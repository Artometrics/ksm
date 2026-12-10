export type ProjectHubSlug =
  | "rainfall-health"
  | "artometrics"
  | "cardinal"
  | "pantheon";

export type ProjectHub = {
  slug: ProjectHubSlug;
  title: string;
  copy: string;
  markClass: string;
  logoSrc?: string;
  letterMark?: string;
  letterClass?: string;
  enter?: { href: string; external?: boolean; label?: string };
  enterDisabled?: boolean;
};

export const PROJECT_HUB_SLUGS: ProjectHubSlug[] = [
  "rainfall-health",
  "artometrics",
  "cardinal",
  "pantheon",
];

const HUBS: Record<ProjectHubSlug, ProjectHub> = {
  "rainfall-health": {
    slug: "rainfall-health",
    title: "Rainfall Health",
    copy:
      "I work at Rainfall Health, where I run the website. That's where I built these skills, and I keep practicing them on my own projects and with the company.",
    markClass: "ksm-nfp-hub--rainfall",
    logoSrc: "/images/brand/rainfall-health-logo-primary.svg",
    enter: { href: "https://rainfallhealth.com", external: true, label: "Enter" },
  },
  artometrics: {
    slug: "artometrics",
    title: "Artometrics",
    copy:
      "Artometrics is my data science magazine for artists. It focuses on the creative industries and culture, and on emerging sciences and ideas where they meet.",
    markClass: "ksm-nfp-hub--artometrics",
    logoSrc: "/images/brand/artometrics-a-tile.svg",
    enter: { href: "https://artometrics.com", external: true, label: "Enter" },
  },
  cardinal: {
    slug: "cardinal",
    title: "Cardinal",
    copy:
      "Cardinal is a philosophical odyssey across modern times, told through the history and the artistic lens of Stanford University, the birthplace of Silicon Valley and the institution that brought together so many people who made huge, influential change. It tells the story of the street names and places you probably grew up around but never knew the history of.",
    markClass: "ksm-nfp-hub--cardinal",
    letterMark: "C",
    letterClass: "ksm-nfp-tile-letter--victorian",
    enter: {
      href: "https://cardinal-510519.web.app",
      external: true,
      label: "Enter",
    },
  },
  pantheon: {
    slug: "pantheon",
    title: "Pantheon",
    copy:
      "Pantheon is a fighting game, in the spirit of Mortal Kombat and Street Fighter, built around historical figures. It's based on MIT's Pantheon, the list of the most-cited people on Wikipedia across languages. The goal is open-source access to models, stories and assets for important figures in history who may not be translated onto the internet yet, and a story that introduces them more honestly, with their real impact rather than the myth. Ironically, it does that through a critical myth of its own: them fighting, inspired by the YouTube series Death Battle.",
    markClass: "ksm-nfp-hub--pantheon",
    letterMark: "P",
    letterClass: "ksm-nfp-tile-letter--pantheon",
    enter: {
      href: "https://pantheon-game-ksm.web.app",
      external: true,
      label: "Enter",
    },
  },
};

export function isProjectHubSlug(slug: string): slug is ProjectHubSlug {
  return PROJECT_HUB_SLUGS.includes(slug as ProjectHubSlug);
}

export function getProjectHub(slug: string): ProjectHub | null {
  if (!isProjectHubSlug(slug)) return null;
  return HUBS[slug];
}