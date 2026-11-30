/** Primary site navigation — five tabs on mobile, sidebar on desktop. */
import { isHiddenPath } from "@/lib/visibility";


export type SiteTab = {
  href: string;
  label: string;
  icon: "projects" | "about" | "home" | "journal" | "archive" | "lab" | "moodboard" | "search" | "library";
  /** Shorter label for the mobile tab */
  short?: string;
  /** Center tab in the mobile bar */
  center?: boolean;
};

const SITE_TABS_ALL: SiteTab[] = [
  { href: "/search", label: "Search", icon: "search" },
  { href: "/library", label: "Library", icon: "library" },
  { href: "/projects", label: "Projects", icon: "projects" },
  { href: "/about", label: "About", icon: "about" },
  { href: "/", label: "Home", icon: "home" },
  { href: "/blog", label: "Journal", icon: "journal" },
  { href: "/moodboard", label: "Moodboard", icon: "moodboard" },
  { href: "/lab", label: "Lab reports", short: "Lab", icon: "lab" },
  { href: "/archive", label: "Archive", icon: "archive" },
];

export const SITE_TABS: SiteTab[] = SITE_TABS_ALL.filter((tab) => !isHiddenPath(tab.href));

/** Mobile tab bar: three tabs. Every page reaches Home, Search, or Library in one tap. */
const MOBILE_TABS_ALL: SiteTab[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/search", label: "Search", icon: "search" },
  { href: "/library", label: "Library", icon: "library" },
];

export const MOBILE_TABS: SiteTab[] = MOBILE_TABS_ALL.filter((tab) => !isHiddenPath(tab.href));

export function sectionLabel(pathname: string) {
  if (pathname === "/" || pathname === "/index") return "Home";
  const tab = SITE_TABS.find(
    (item) => item.href !== "/" && isTabActive(pathname, item.href),
  );
  if (tab) return tab.label;
  if (pathname.startsWith("/cv")) return "CV";
  if (pathname.startsWith("/search")) return "Search";
  if (pathname.startsWith("/library")) return "Library";
  if (pathname.startsWith("/moodboard")) return "Moodboard";
  if (pathname.startsWith("/gallery")) return "Gallery";
  if (pathname.startsWith("/desk")) return "Desk";
  if (pathname.startsWith("/legal")) return "Legal";
  if (pathname.startsWith("/now")) return "Now";
  if (pathname.startsWith("/inventory")) return "Inventory";
  return "KSM";
}

export function isTabActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/" || pathname === "/index";
  if (href === "/blog") {
    return pathname === "/blog" || pathname.startsWith("/blog/");
  }
  if (href === "/projects") {
    return pathname === "/projects" || pathname.startsWith("/projects/");
  }
  if (href === "/about") {
    return pathname === "/about" || pathname === "/cv";
  }
  if (href === "/archive") {
    return pathname === "/archive" || pathname.startsWith("/archive/");
  }
  if (href === "/lab") {
    return pathname === "/lab" || pathname.startsWith("/lab/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Parent category for the back chevron. Null on top-level pages. */
export function parentOf(pathname: string): { href: string; label: string } | null {
  if (pathname.startsWith("/blog/posts/")) return { href: "/blog", label: "Journal" };
  if (pathname.startsWith("/projects/")) return { href: "/projects", label: "Projects" };
  if (pathname.startsWith("/lab/")) return { href: "/lab", label: "Lab" };
  if (pathname.startsWith("/gallery/")) return { href: "/gallery", label: "Gallery" };
  if (pathname.startsWith("/moodboard/")) return { href: "/moodboard", label: "Moodboard" };
  if (pathname.startsWith("/archive/")) return { href: "/archive", label: "Archive" };
  if (pathname.startsWith("/inventory/")) return { href: "/inventory", label: "Inventory" };
  return null;
}
