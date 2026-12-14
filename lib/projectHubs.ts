/** One ordered list drives the home menu and newspaper project hubs. */

export const HUB_PLACEHOLDER_COPY = "Write-up coming soon.";

export type ProjectHubSlug =
  | "cardinal"
  | "pantheon"
  | "gotha"
  | "artometrics"
  | "ballpark"
  | "tara"
  | "rainfall-health"
  | "dwts";

export type ProjectHubEnter = {
  href: string;
  external?: boolean;
  label?: string;
};

export type ProjectHub = {
  slug: ProjectHubSlug;
  title: string;
  /** Label on the home menu tile. */
  menuLabel: string;
  /** Hero peek for the glass-folder menu card (web). */
  menuArt?: string;
  /** 1 = one cell in the 3-column menu; 3 = full-width row. */
  menuSpan: 1 | 3;
  copy: string;
  markClass: string;
  logoSrc?: string;
  markId?: "cardinal" | "pantheon" | "rainfall";
  letterMark?: string;
  letterClass?: string;
  enter?: ProjectHubEnter;
};

export const KSM_HOME_PROJECTS: ProjectHub[] = [
  {
    slug: "cardinal",
    title: "Cardinal",
    menuLabel: "Cardinal",
    menuArt: "/images/projects/cardinal/cardinal-hero.webp",
    menuSpan: 1,
    copy:
      "Cardinal is a philosophical odyssey across modern times, told through the history and the artistic lens of Stanford University, the birthplace of Silicon Valley and the institution that brought together so many people who made huge, influential change. It tells the story of the street names and places you probably grew up around but never knew the history of.",
    markClass: "ksm-nfp-hub--cardinal",
    markId: "cardinal",
    enter: { href: "https://stanford.phd", external: true, label: "Enter" },
  },
  {
    slug: "pantheon",
    title: "Pantheon",
    menuLabel: "Pantheon",
    menuArt: "/images/projects/pantheon/menu.jpg",
    menuSpan: 1,
    copy:
      "Pantheon is a fighting game, in the spirit of Mortal Kombat and Street Fighter, built around historical figures. It's based on MIT's Pantheon, the list of the most-cited people on Wikipedia across languages. The goal is open-source access to models, stories and assets for important figures in history who may not be translated onto the internet yet, and a story that introduces them more honestly, with their real impact rather than the myth. Ironically, it does that through a critical myth of its own: them fighting, inspired by the YouTube series Death Battle.",
    markClass: "ksm-nfp-hub--pantheon",
    markId: "pantheon",
    enter: {
      href: "https://pantheon-game-ksm.web.app",
      external: true,
      label: "Enter",
    },
  },
  {
    slug: "gotha",
    title: "Gotha",
    menuLabel: "Gotha",
    menuArt: "/images/projects/gotha/home.jpg",
    menuSpan: 1,
    copy:
      "Biographies of artifacts — a poem, a book, an object — and the real-world actions they connect to.",
    markClass: "ksm-nfp-hub--gotha",
    letterMark: "G",
    letterClass: "ksm-nfp-tile-letter--victorian",
    enter: { href: "https://gotha.artometrics.com", external: true, label: "Enter" },
  },
  {
    slug: "artometrics",
    title: "Artometrics",
    menuLabel: "Artometrics",
    menuArt: "/images/projects/artometrics/artometrics-hero.webp",
    menuSpan: 1,
    copy:
      "Artometrics is my data science magazine for artists. It focuses on the creative industries and culture, and on emerging sciences and ideas where they meet.",
    markClass: "ksm-nfp-hub--artometrics",
    logoSrc: "/images/brand/artometrics-a-tile.svg",
    enter: { href: "https://artometrics.com", external: true, label: "Enter" },
  },
  {
    slug: "ballpark",
    title: "Ballpark",
    menuLabel: "Ballpark",
    menuArt: "/images/projects/ballpark/banner.jpg",
    menuSpan: 1,
    copy:
      "Teams, venues, players and iconic moments across the major leagues, on one map.",
    markClass: "ksm-nfp-hub--ballpark",
    letterMark: "B",
    letterClass: "ksm-nfp-tile-letter--pantheon",
    enter: { href: "https://ballpark-510519.web.app", external: true, label: "Enter" },
  },
  {
    slug: "tara",
    title: "Tara",
    menuLabel: "Tara",
    menuArt: "/images/gallery/foliage-crimson.jpg",
    menuSpan: 1,
    copy: HUB_PLACEHOLDER_COPY,
    markClass: "ksm-nfp-hub--tara",
    letterMark: "T",
    letterClass: "ksm-nfp-tile-letter--victorian",
    enter: { href: "https://tara-bridal-510519.web.app", external: true, label: "Enter" },
  },
  {
    slug: "rainfall-health",
    title: "Rainfall Health",
    menuLabel: "Rainfall Health",
    menuArt: "/images/search-idle/pp-halftone.jpg",
    menuSpan: 1,
    copy:
      "I work at Rainfall Health, where I run the website. That's where I built these skills, and I keep practicing them on my own projects and with the company.",
    markClass: "ksm-nfp-hub--rainfall",
    markId: "rainfall",
    enter: { href: "https://rainfallhealth.com", external: true, label: "Enter" },
  },
  {
    slug: "dwts",
    title: "Data with the Stars",
    menuLabel: "Data with the Stars",
    menuArt: "/images/projects/dwts/home.jpg",
    menuSpan: 1,
    copy:
      "Unofficial Dancing with the Stars fan stats: seasons, couples, scores, songs and judges.",
    markClass: "ksm-nfp-hub--dwts",
    letterMark: "★",
    letterClass: "ksm-nfp-tile-letter--pantheon",
    enter: { href: "https://dwts-510519.web.app", external: true, label: "Enter" },
  },
];

export const KSM_HOME_NAV_LINKS = [
  { label: "Blog", href: "/blog", menuArt: "/images/menu/journal.jpg" },
  { label: "About", href: "/about", menuArt: "/images/menu/about.jpg" },
  { label: "Launcher", href: "/launcher", menuArt: "/images/menu/lab.jpg" },
] as const;

export const PROJECT_HUB_SLUGS: ProjectHubSlug[] = KSM_HOME_PROJECTS.map((p) => p.slug);

const HUB_BY_SLUG = Object.fromEntries(KSM_HOME_PROJECTS.map((p) => [p.slug, p])) as Record<
  ProjectHubSlug,
  ProjectHub
>;

export function isProjectHubSlug(slug: string): slug is ProjectHubSlug {
  return PROJECT_HUB_SLUGS.includes(slug as ProjectHubSlug);
}

export function getProjectHub(slug: string): ProjectHub | null {
  if (!isProjectHubSlug(slug)) return null;
  return HUB_BY_SLUG[slug];
}

/** Slugs that use the newspaper hub instead of the long essay / concept page. */
export function hubOverridesEssay(slug: string): boolean {
  return isProjectHubSlug(slug);
}