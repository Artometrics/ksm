import { BANNER_ART, PROJECT_BANNERS, type BannerArt } from "@/data/banners";

type PostLike = {
  slug: string;
  heroImage?: string | null;
  image?: unknown;
  body?: string;
};

export type Banner = { src: string; credit?: BannerArt };

/** Fallback banner: our own spray-gloss texture art, never empty or black. */
export const DEFAULT_BANNER = "/images/textures/v2/default-banner.jpg";

function rawThumb(post: PostLike): string | undefined {
  if (post.heroImage) return post.heroImage;
  if (typeof post.image === "object" && post.image && "url" in post.image) {
    return String((post.image as { url?: string }).url);
  }
  return undefined;
}

/** Every post gets a wide banner: credited art first, then its own photo, then the house texture. */
export function postBanner(post: PostLike): Banner {
  const art = BANNER_ART[post.slug];
  if (art) return { src: art.src, credit: art };
  const own = rawThumb(post);
  if (own && !own.endsWith(".svg")) return { src: own };
  return { src: DEFAULT_BANNER };
}

/** LinkedIn and X don't render SVG share images, so point social tags at the PNG twin. */
export function socialImage(src: string): string {
  return src === "/images/og/show-your-process.svg" ||
    src === "/images/essay/show-your-process-hero.webp"
    ? "/images/og/show-your-process.webp"
    : src;
}

export function readingMinutes(html: string | undefined): number {
  if (!html) return 1;
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}


/** Text-free banner for a project card or hero. */
export function projectBanner(id: string, fallback?: string): Banner {
  const art = PROJECT_BANNERS[id];
  if (art) return { src: art.src, credit: art };
  return { src: fallback ?? DEFAULT_BANNER };
}

export function creditLine(art: BannerArt | undefined): string | null {
  if (!art) return null;
  if (art.license === "Original") return `Banner: ${art.title}.`;
  return `Banner: ${art.artist}, ${art.title} (${art.date}). ${art.license}, via Wikimedia Commons.`;
}
