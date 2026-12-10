import type { BlogPost } from "@/lib/content";
import { postBanner } from "@/lib/banners";

export type HomeHeroSlide = {
  key: string;
  category: string;
  title: string;
  description: string;
  image: string;
  href: string;
  external?: boolean;
};

export function getHomeHeroSlides(featured: BlogPost): HomeHeroSlide[] {
  const essayImage = featured.heroImage || postBanner(featured).src;

  return [
    {
      key: featured.slug,
      category: "OPINION",
      title: featured.title,
      description: featured.description ?? "",
      image: essayImage,
      href: `/blog/posts/${featured.slug}`,
    },
    {
      key: "gta-6-leak",
      category: "NEWS",
      title:
        "Take-Two's takedowns hit thousands of GTA 6 PC port repositories, but the ports keep coming back",
      description:
        "Since GTA 6 launched on November 19, 2026, Take-Two has filed copyright notices covering roughly 14,000 GitHub repositories. Unofficial PC ports are still being released.",
      image: "/images/brand/gta-6-leak-hero.webp",
      href: "https://artometrics.com/gta-6-leak",
      external: true,
    },
  ];
}