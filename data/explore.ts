/** "Explore the universe" links: the outside places Kyle wants people to land. */
export type ExploreLink = {
  id: string;
  title: string;
  line: string;
  /** null = URL not on file yet; the tile shows but does not link. */
  href: string | null;
  art: string;
  external: boolean;
};

export const EXPLORE_LINKS: ExploreLink[] = [
  {
    id: "artometrics",
    title: "Artometrics",
    line: "Data journalism on culture",
    href: "https://artometrics.com",
    art: "/images/banners/projects/artometrics.jpg",
    external: true,
  },
  {
    id: "youtube",
    title: "YouTube",
    line: "Artometrics on video",
    href: "https://www.youtube.com/@artometrics",
    art: "/images/banners/moodboard-2025-08.jpg",
    external: true,
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    line: "Work history",
    // Kyle's LinkedIn profile URL is not on file yet. Add it here.
    href: null,
    art: "/images/banners/projects/intern-to-impact.jpg",
    external: true,
  },
  {
    id: "cardinal",
    title: "Cardinal",
    line: "The Stanford corridor book",
    href: "/projects/cardinal",
    art: "/images/collectibles/cardinal-oil.jpg",
    external: false,
  },
];
