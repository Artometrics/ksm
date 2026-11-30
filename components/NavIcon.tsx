import {
  Archive,
  FlaskConical,
  FolderKanban,
  House,
  Images,
  Library,
  Search,
  Newspaper,
  UserRound,
} from "lucide-react-native";
import type { SiteTab } from "@/lib/nav";

const ICONS: Record<SiteTab["icon"], typeof House> = {
  projects: FolderKanban,
  about: UserRound,
  home: House,
  journal: Newspaper,
  moodboard: Images,
  lab: FlaskConical,
  archive: Archive,
  search: Search,
  library: Library,
};

export function NavIcon({
  name,
  size = 18,
  color = "currentColor",
}: {
  name: SiteTab["icon"];
  size?: number;
  color?: string;
}) {
  const Icon = ICONS[name];
  return <Icon size={size} color={color} strokeWidth={1.75} />;
}
