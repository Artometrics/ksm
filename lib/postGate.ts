import { siteFlags, isHiddenPostSlug } from "@/lib/visibility";
import type { BlogPost } from "@/lib/content";

/** Calendar-day comparison in UTC (matches content pubDate handling). */
export function parseCalendarDate(isoOrYmd: string): Date | null {
  const raw = isoOrYmd.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const d = new Date(`${raw}T00:00:00.000Z`);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function startOfUtcDay(d: Date): number {
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

export function isReleaseDateFuture(releaseDate: string | null | undefined, now = new Date()): boolean {
  if (!releaseDate) return false;
  const rd = parseCalendarDate(releaseDate);
  if (!rd) return false;
  return startOfUtcDay(rd) > startOfUtcDay(now);
}

export function isPostComingSoon(
  post: Pick<BlogPost, "slug" | "id" | "releaseDate">,
  now = new Date(),
): boolean {
  if (siteFlags.showUnfinished) return false;
  if (isHiddenPostSlug(post.slug) || isHiddenPostSlug(post.id)) return true;
  return isReleaseDateFuture(post.releaseDate ?? null, now);
}

export function formatComingLabel(releaseDate: string | null | undefined): string {
  if (!releaseDate) return "Coming soon";
  const rd = parseCalendarDate(releaseDate);
  if (!rd) return "Coming soon";
  const month = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(rd);
  const day = rd.getUTCDate();
  return `Coming ${month} ${day}`;
}