import type { ProjectHubSlug } from "@/lib/projectHubs";

export type MenuCardVariant =
  | "cardinal"
  | "pantheon"
  | "gotha"
  | "artometrics"
  | "ballpark"
  | "tara"
  | "rainfall"
  | "dwts"
  | "blog"
  | "about"
  | "launcher";

export function menuCardVariantForProject(slug: ProjectHubSlug): MenuCardVariant {
  if (slug === "rainfall-health") return "rainfall";
  if (slug === "dwts") return "dwts";
  return slug as MenuCardVariant;
}

export function menuCardVariantForNav(label: string): MenuCardVariant {
  const key = label.toLowerCase();
  if (key === "blog" || key === "about" || key === "launcher") return key;
  return "blog";
}