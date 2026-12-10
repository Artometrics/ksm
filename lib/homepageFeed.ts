import { getAllBlogPosts, getBlogPosts, type BlogPost } from "@/lib/content";
import { postBanner } from "@/lib/banners";
import { formatComingLabel, isPostComingSoon } from "@/lib/postGate";
import { siteFlags } from "@/lib/visibility";

export type ComingSoonTeaser = {
  title: string;
  section?: string;
  releaseDate?: string;
  image?: string;
  slug?: string;
};

export type HomeTile =
  | {
      kind: "open";
      key: string;
      title: string;
      section: string;
      href: string;
      image: string;
    }
  | {
      kind: "locked";
      key: string;
      title: string;
      section: string;
      image: string;
      comingLabel: string;
    };

/** Four project tiles under “Weekend work” on the newspaper home. */
export type HomeProjectTile =
  | {
      kind: "project-link";
      key: string;
      title: string;
      section: string;
      href: string;
      image?: string;
      letterMark?: string;
      markClass?: string;
    }
  | {
      kind: "project-soon";
      key: string;
      title: string;
      section: string;
      image?: string;
      letterMark?: string;
      markClass?: string;
    };

export const HOME_PROJECT_SECTION = "Weekend work";

export type HomeStoryRow = {
  key: string;
  title: string;
  section: string;
  dateLabel: string;
  href: string;
  image: string;
  author: string;
};

function sectionOf(post: BlogPost): string {
  return post.tags?.[0] ?? "Journal";
}

/** Art for locked "Coming soon" tiles whose posts have no art of their own. */
const LOCKED_TILE_ART: Record<string, string> = {
  "how-i-build-with-ai-agents": "/images/essay/ksm_a2_glyphs.webp",
  "pantheon-dev-log": "/images/essay/ksm_a3_witchhouse.webp",
};

function tileImage(post: BlogPost): string {
  return LOCKED_TILE_ART[post.slug] || post.heroImage || postBanner(post).src;
}

function lockedTilesFromPosts(now: Date): HomeTile[] {
  return getAllBlogPosts()
    .filter((p) => isPostComingSoon(p, now))
    .sort((a, b) => (a.title || "").localeCompare(b.title || ""))
    .map((post) => ({
      kind: "locked" as const,
      key: `post-${post.slug}`,
      title: post.title,
      section: sectionOf(post),
      image: tileImage(post),
      comingLabel: formatComingLabel(post.releaseDate ?? null),
    }));
}

function lockedTilesFromTeasers(existingSlugs: Set<string>): HomeTile[] {
  const teasers = siteFlags.comingSoonTeasers ?? [];
  return teasers
    .filter((t) => !t.slug || !existingSlugs.has(t.slug))
    .map((t, i) => ({
      kind: "locked" as const,
      key: `teaser-${t.slug ?? i}`,
      title: t.title,
      section: t.section ?? "Journal",
      image: t.image ?? "/images/textures/v2/default-banner.jpg",
      comingLabel: formatComingLabel(t.releaseDate ?? null),
    }));
}

export function getHomeSectionLabel(tiles: HomeTile[]): string {
  const sections = tiles.map((t) => t.section).filter(Boolean);
  if (!sections.length) return "Journal";
  const counts = new Map<string, number>();
  for (const s of sections) counts.set(s, (counts.get(s) ?? 0) + 1);
  let best = sections[0];
  let bestN = 0;
  for (const [s, n] of counts) {
    if (n > bestN) {
      best = s;
      bestN = n;
    }
  }
  return best;
}

export function getHomeProjectTiles(): HomeProjectTile[] {
  return [
    {
      kind: "project-link",
      key: "rainfall-health",
      title: "Rainfall Health",
      section: HOME_PROJECT_SECTION,
      href: "https://rainfallhealth.com",
      image: "/images/brand/rainfall-r-mark.svg",
      markClass: "ksm-nfp-tile--rainfall",
    },
    {
      kind: "project-link",
      key: "artometrics",
      title: "Artometrics",
      section: HOME_PROJECT_SECTION,
      href: "https://artometrics.com",
      image: "/images/brand/artometrics-a-tile.svg",
      markClass: "ksm-nfp-tile--artometrics",
    },
    {
      kind: "project-soon",
      key: "cardinal",
      title: "Cardinal",
      section: HOME_PROJECT_SECTION,
      letterMark: "C",
      markClass: "ksm-nfp-tile--cardinal",
    },
    {
      kind: "project-soon",
      key: "pantheon",
      title: "Pantheon",
      section: HOME_PROJECT_SECTION,
      image: "/images/brand/pantheon-temple-mark.svg",
      markClass: "ksm-nfp-tile--pantheon",
    },
  ];
}

export function getHomeTiles(now = new Date()): HomeTile[] {
  const lockedFromPosts = lockedTilesFromPosts(now);
  const slugSet = new Set(
    getAllBlogPosts()
      .filter((p) => isPostComingSoon(p, now))
      .map((p) => p.slug),
  );
  const lockedTeasers = lockedTilesFromTeasers(slugSet);
  const locked = [...lockedFromPosts, ...lockedTeasers];

  const featured = siteFlags.featuredPost;
  const openPosts = getBlogPosts()
    .filter((p) => p.slug !== featured)
    .slice(0, 4)
    .map((post) => ({
      kind: "open" as const,
      key: `open-${post.slug}`,
      title: post.title,
      section: sectionOf(post),
      href: `/blog/posts/${post.slug}`,
      image: tileImage(post),
    }));

  return [...locked, ...openPosts];
}

export function getHomeStoryRows(now = new Date()): HomeStoryRow[] {
  const featured = siteFlags.featuredPost;

  return getBlogPosts()
    .filter((p) => p.slug !== featured)
    .map((post) => ({
      key: post.slug,
      title: post.title,
      section: sectionOf(post),
      dateLabel: post.pubDate
        ? new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC",
          }).format(new Date(post.pubDate))
        : "",
      href: `/blog/posts/${post.slug}`,
      image: tileImage(post),
      author: "Kyle McAuliffe",
    }));
}