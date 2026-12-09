#!/usr/bin/env node
/**
 * Parse Hemingway markdown collections into JSON for the Expo app.
 * Also copies author/thumbnail images from src/images → public/images.
 */
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  cpSync,
  existsSync,
} from "node:fs";
import { join, dirname, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { marked } from "marked";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT = join(ROOT, "src/generated");
const CONTENT = join(ROOT, "src/content");

mkdirSync(OUT, { recursive: true });

function listFiles(dir, exts = [".md", ".mdx"]) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => exts.includes(extname(f)))
    .map((f) => join(dir, f));
}

function rewriteAssetUrl(url) {
  if (typeof url !== "string") return url;
  return url
    .replace(/^\/src\/images\//, "/images/")
    .replace(/^\.\.\/\.\.\/images\//, "/images/")
    .replace(/^\/src\//, "/");
}

function normalizeImageField(value) {
  if (!value) return value;
  if (typeof value === "string") return rewriteAssetUrl(value);
  if (typeof value === "object" && value.url) {
    return { ...value, url: rewriteAssetUrl(value.url) };
  }
  return value;
}

function copyDirIfExists(from, to) {
  if (!existsSync(from)) return;
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to, { recursive: true });
}

copyDirIfExists(
  join(ROOT, "src/images/authors"),
  join(ROOT, "public/images/authors"),
);
copyDirIfExists(
  join(ROOT, "src/images/thumbnails"),
  join(ROOT, "public/images/thumbnails"),
);
copyDirIfExists(
  join(ROOT, "src/images/about"),
  join(ROOT, "public/images/about"),
);

// Hemingway uses `posts/`; also accept `blog/` if present.
const postsDir = existsSync(join(CONTENT, "posts"))
  ? join(CONTENT, "posts")
  : join(CONTENT, "blog");

const blog = listFiles(postsDir).map((file) => {
  const raw = readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const id = basename(file, extname(file));
  const slug = data.slug ?? id;
  const image = normalizeImageField(data.image);
  // An explicit frontmatter `heroImage` wins over the legacy `image` field.
  const heroImage = data.heroImage
    ? rewriteAssetUrl(data.heroImage)
    : typeof image === "object" && image?.url
      ? image.url
      : typeof image === "string"
        ? image
        : "";

  const releaseDate =
    typeof data.releaseDate === "string" && data.releaseDate.trim()
      ? data.releaseDate.trim()
      : null;

  return {
    id,
    title: data.title,
    slug,
    pubDate: data.pubDate ? new Date(data.pubDate).toISOString() : null,
    releaseDate,
    description: data.description ?? "",
    heroImage,
    image,
    tags: Array.isArray(data.tags) ? data.tags : [],
    author: data.author ?? null,
    draft: Boolean(data.draft),
    isRecent: Boolean(data.isRecent),
    isPopular: Boolean(data.isPopular),
    isLocked: Boolean(data.isLocked),
    audioSrc: data.audioSrc ?? null,
    audioDuration: data.audioDuration ?? null,
    photoCarousel: Array.isArray(data.photoCarousel) ? data.photoCarousel : null,
    body: marked.parse(content.trim(), { async: false }),
    bodyFormat: "html",
  };
});

const podcast = listFiles(join(CONTENT, "podcast")).map((file) => {
  const raw = readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const id = basename(file, extname(file));
  const isLocked = Boolean(data.isLocked);
  return {
    id,
    title: data.title,
    pubDate: data.pubDate ? new Date(data.pubDate).toISOString() : null,
    description: data.description ?? "",
    author: data.author ?? "",
    image: normalizeImageField(data.image),
    guestAvatar: normalizeImageField(data.guestAvatar),
    episodeNumber: data.episodeNumber ?? null,
    duration: data.duration ?? null,
    audioSrc: data.audioSrc ?? null,
    tags: data.tags ?? [],
    isRecent: Boolean(data.isRecent),
    isPopular: Boolean(data.isPopular),
    isLocked,
    body: isLocked ? "" : marked.parse(content.trim(), { async: false }),
    bodyFormat: "html",
  };
});

const authors = listFiles(join(CONTENT, "authors"), [".md"]).map((file) => {
  const raw = readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const id = basename(file, extname(file));
  return {
    id,
    name: data.name,
    role: data.role ?? null,
    bio: data.bio ?? content.trim() ?? null,
    image: normalizeImageField(data.image),
    socials: data.socials ?? null,
  };
});

const legal = listFiles(join(CONTENT, "legal"), [".md"]).map((file) => {
  const raw = readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const id = basename(file, extname(file));
  return {
    id,
    page: data.page ?? id,
    pubDate: data.pubDate ? new Date(data.pubDate).toISOString() : null,
    body: marked.parse(content.trim(), { async: false }),
    bodyFormat: "html",
  };
});

const lab = listFiles(join(CONTENT, "lab")).map((file) => {
  const raw = readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const id = basename(file, extname(file));
  const slug = data.slug ?? id;
  return {
    id,
    title: data.title,
    slug,
    order: Number.isFinite(data.order) ? data.order : 0,
    pubDate: data.pubDate ? new Date(data.pubDate).toISOString() : null,
    description: data.description ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    author: data.author ?? null,
    disposition: data.disposition ?? "",
    body: marked.parse(content.trim(), { async: false }),
    bodyFormat: "html",
  };
});

writeFileSync(join(OUT, "blog.json"), JSON.stringify(blog, null, 2));
writeFileSync(join(OUT, "podcast.json"), JSON.stringify(podcast, null, 2));
writeFileSync(join(OUT, "authors.json"), JSON.stringify(authors, null, 2));
writeFileSync(join(OUT, "legal.json"), JSON.stringify(legal, null, 2));
writeFileSync(join(OUT, "lab.json"), JSON.stringify(lab, null, 2));

const index = {
  blog: blog.length,
  podcast: podcast.length,
  authors: authors.length,
  legal: legal.length,
  lab: lab.length,
  generatedAt: new Date().toISOString(),
};
writeFileSync(join(OUT, "index.json"), JSON.stringify(index, null, 2));

const site =
  process.env.EXPO_PUBLIC_SITE_URL ||
  process.env.PUBLIC_SITE_URL ||
  "https://kylesmcauliffe.com";
const hiddenPostIds = new Set(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]);
const siteFlags = JSON.parse(readFileSync(join(ROOT, "data/siteFlags.json"), "utf8"));
const hiddenPostSlugs = new Set(siteFlags.showUnfinished ? [] : siteFlags.hiddenPostSlugs || []);
const hiddenPathPrefixes = siteFlags.showUnfinished ? [] : siteFlags.hiddenPathPrefixes || [];
function isHiddenHref(href) {
  if (!href || typeof href !== "string") return false;
  let path = href;
  try {
    if (/^[a-z]+:/i.test(href)) {
      const url = new URL(href);
      const host = url.host;
      if (!/(^|\.)kylesmcauliffe\.com$/i.test(host) && !/(^|\.)ksm-510519(\.|$)/i.test(host)) {
        return false;
      }
      path = url.pathname;
    }
  } catch {
    return false;
  }
  const clean = path.split("?")[0].split("#")[0] || "/";
  return hiddenPathPrefixes.some((prefix) => clean === prefix || clean.startsWith(prefix + "/"));
}
function isListedPost(p) {
  return !p.draft && p.pubDate && !hiddenPostIds.has(p.id) && !hiddenPostSlugs.has(p.id) && !hiddenPostSlugs.has(p.slug);
}
const rssItems = blog
  .filter((p) => isListedPost(p))
  .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())
  .map(
    (p) => `    <item>
      <title><![CDATA[${p.title}]]></title>
      <link>${site}/blog/posts/${p.slug}/</link>
      <guid>${site}/blog/posts/${p.slug}/</guid>
      <pubDate>${new Date(p.pubDate).toUTCString()}</pubDate>
      <description><![CDATA[${p.description}]]></description>
    </item>`,
  )
  .join("\n");
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>KSM Magazine</title>
    <link>${site}</link>
    <description>Essays, interviews, and cultural signal</description>
${rssItems}
  </channel>
</rss>
`;
mkdirSync(join(ROOT, "public"), { recursive: true });
writeFileSync(join(ROOT, "public/rss.xml"), rss);

const projects = JSON.parse(
  readFileSync(join(ROOT, "data/projects.json"), "utf8"),
);
const desk = JSON.parse(readFileSync(join(ROOT, "data/desk.json"), "utf8"));
const searchIndex = [
  {
    title: "Archive",
    line: "Searchable library of notes and on-site assets.",
    href: "/archive",
    tags: ["Archive"],
    kind: "page",
  },
  {
    title: "Desk",
    line: "Working project and doc links.",
    href: "/desk",
    tags: ["Desk"],
    kind: "page",
  },
  ...desk.projects.map((item) => ({
    title: item.title,
    line: item.line,
    href: item.href,
    tags: ["Desk"],
    kind: "desk",
  })),
  ...desk.docs.map((item) => ({
    title: item.title,
    line: item.line,
    href: item.href,
    tags: ["Docs"],
    kind: "doc",
  })),
  ...projects.map((item) => ({
    title: item.title,
    line: item.line,
    href: `/projects/${item.id}`,
    tags: item.tags,
    kind: item.kind,
  })),
  ...blog
    .filter((p) => isListedPost(p))
    .map((p) => ({
      title: p.title,
      line: p.description,
      href: `/blog/posts/${p.slug}`,
      tags: p.tags,
      kind: "journal",
    })),
  {
    title: "Lab reports",
    line: "Records of retired and archived side projects.",
    href: "/lab",
    tags: ["Lab"],
    kind: "page",
  },
  ...lab.map((p) => ({
    title: p.title,
    line: p.description,
    href: `/lab/${p.slug}`,
    tags: p.tags,
    kind: "lab",
  })),
];
const visibleSearchIndex = searchIndex.filter((item) => !isHiddenHref(item.href));
writeFileSync(
  join(ROOT, "public/search-index.json"),
  JSON.stringify(visibleSearchIndex, null, 2),
);

console.log(
  `Content built → src/generated/ (${blog.length} posts, ${lab.length} lab reports, ${podcast.length} podcast, ${authors.length} authors, ${legal.length} legal)`,
);
