import flags from "@/data/siteFlags.json";

export type HomeLayout = "editorial" | "launcher";

export type ComingSoonTeaserFlag = {
  title: string;
  section?: string;
  releaseDate?: string;
  image?: string;
  slug?: string;
};

export const siteFlags = flags as {
  homeLayout: HomeLayout;
  /** Slug of the essay shown on the temporary newspaper-style homepage. */
  featuredPost: string;
  showUnfinished: boolean;
  hiddenPathPrefixes: string[];
  hiddenPostSlugs: string[];
  /** Teasers for pieces without a markdown file yet (deduped by slug when a post exists). */
  comingSoonTeasers?: ComingSoonTeaserFlag[];
};

const OUR_HOST = /(^|\.)kylesmcauliffe\.com$|(^|\.)ksm-510519(\.|$)/i;

function pathnameOf(href: string): { path: string; ourHost: boolean } | null {
  try {
    if (/^[a-z]+:/i.test(href)) {
      const url = new URL(href);
      return {
        path: url.pathname,
        ourHost: OUR_HOST.test(url.host),
      };
    }
    return { path: href, ourHost: true };
  } catch {
    return null;
  }
}

/** True when this href should be omitted from public UI (nav, footer, lists, in-page links). */
export function isHiddenPath(href: string | null | undefined): boolean {
  if (!href || siteFlags.showUnfinished) return false;
  const parsed = pathnameOf(href);
  if (!parsed || !parsed.ourHost) return false;
  const path = parsed.path.split("?")[0].split("#")[0] || "/";
  return siteFlags.hiddenPathPrefixes.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}

export function isHiddenPostSlug(slug: string | null | undefined): boolean {
  if (!slug || siteFlags.showUnfinished) return false;
  return siteFlags.hiddenPostSlugs.includes(slug);
}

export function visibleHref<T extends { href: string }>(items: readonly T[]): T[] {
  return items.filter((item) => !isHiddenPath(item.href));
}
