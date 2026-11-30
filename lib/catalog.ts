/** One flat catalog of everything public, for Home rows, Search, and Library. */
import { getBlogPosts, getLabReports } from "@/lib/content";
import { postBanner, projectBanner, readingMinutes } from "@/lib/banners";
import { projects } from "@/lib/projects";
import { labCoverSrc } from "@/lib/labMedia";

export type Kind = "article" | "video" | "update" | "project" | "lab" | "art";

export type CatalogItem = {
  id: string;
  title: string;
  line: string;
  href: string;
  kind: Kind;
  icon: "article" | "video" | "update" | "project" | "lab" | "art";
  date: string | null;
  meta: string;
  art?: string;
  text: string;
};

const KIND_LABEL: Record<Kind, string> = {
  article: "Article",
  video: "Video",
  update: "Update",
  project: "Project",
  lab: "Lab report",
  art: "Art",
};

export const KIND_FILTERS: { id: Kind | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "article", label: "Articles" },
  { id: "video", label: "Videos" },
  { id: "update", label: "Updates" },
  { id: "project", label: "Projects" },
  { id: "lab", label: "Lab" },
  { id: "art", label: "Art" },
];

export function shortDate(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(d);
}

const strip = (html: string | undefined) => (html ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

export function postKind(post: { tags?: string[]; body?: string }): Kind {
  if (post.body?.includes("<video")) return "video";
  if (post.tags?.some((t) => /weekend|update/i.test(t))) return "update";
  return "article";
}

function meta(kind: Kind, date: string | null, extra?: string) {
  return [KIND_LABEL[kind], date ? shortDate(date) : null, extra].filter(Boolean).join(" · ");
}

export function getCatalog(): CatalogItem[] {
  const posts: CatalogItem[] = getBlogPosts().map((post) => {
    const kind = postKind(post);
    return {
      id: `post-${post.slug}`,
      title: post.title,
      line: post.description ?? "",
      href: `/blog/posts/${post.slug}`,
      kind,
      icon: kind,
      date: post.pubDate ?? null,
      meta: meta(kind, post.pubDate ?? null, `${readingMinutes(post.body)} min`),
      art: postBanner(post).src,
      text: `${post.title} ${post.description ?? ""} ${(post.tags ?? []).join(" ")} ${strip(post.body).slice(0, 1200)}`.toLowerCase(),
    };
  });
  const work: CatalogItem[] = projects
    .filter((p) => p.kind === "project" || p.kind === "paper")
    .map((p) => ({
      id: `project-${p.id}`,
      title: p.title,
      line: p.line,
      href: `/projects/${p.id}`,
      kind: "project" as const,
      icon: "project" as const,
      date: p.year ? `${p.year}-01-01T00:00:00.000Z` : null,
      meta: [p.kind === "paper" ? "Working paper" : "Project", p.year, p.tags?.[0]].filter(Boolean).join(" · "),
      art: projectBanner(p.id, p.cover).src,
      text: `${p.title} ${p.line} ${(p.tags ?? []).join(" ")}`.toLowerCase(),
    }));
  const lab: CatalogItem[] = getLabReports().map((r) => ({
    id: `lab-${r.slug}`,
    title: r.title,
    line: r.description ?? "",
    href: `/lab/${r.slug}`,
    kind: "lab" as const,
    icon: "lab" as const,
    date: r.pubDate ?? null,
    meta: meta("lab", r.pubDate ?? null, `${readingMinutes(r.body)} min`),
    art: labCoverSrc(r.slug),
    text: `${r.title} ${r.description ?? ""} ${strip(r.body).slice(0, 800)}`.toLowerCase(),
  }));
  const art: CatalogItem[] = [
    { id: "art-gallery", title: "Gallery", line: "Photo albums", href: "/gallery", art: "/images/banners/moodboard-2025-07.jpg" },
    { id: "art-moodboard", title: "Moodboard", line: "Reference journal", href: "/moodboard", art: "/images/banners/moodboard-2025-04.jpg" },
  ].map((a) => ({ ...a, kind: "art" as const, icon: "art" as const, date: null, meta: `Art · ${a.line}`, text: `${a.title} ${a.line} art`.toLowerCase() }));
  return [...posts, ...work, ...lab, ...art];
}

export function byRecent(a: CatalogItem, b: CatalogItem) {
  return (b.date ?? "").localeCompare(a.date ?? "");
}
