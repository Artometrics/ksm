import { Text, View } from "react-native";
import { Link } from "expo-router";
import { Wrapper } from "@/components/Wrapper";
import { isHiddenPath } from "@/lib/visibility";

const LINKS = [
  ["/projects", "Projects"],
  ["/", "Home"],
  ["/blog", "Journal"],
  ["/moodboard", "Moodboard"],
  ["/lab", "Lab reports"],
  ["/archive", "Archive"],
  ["/inventory", "Inventory"],
  ["/about", "About"],
  ["/sources", "Sources"],
  ["/cv", "CV"],
  ["/desk", "Desk"],
  ["/legal/privacy", "Privacy"],
] as const;

export function SiteFooter() {
  return (
    <View className="ksm-footer">
      <Wrapper className="gap-4 py-8">
        <View className="flex-row flex-wrap gap-4">
          {LINKS.filter(([href]) => !isHiddenPath(href)).map(([href, label]) => (
            <Link key={href} href={href as "/"}>
              <Text className="ksm-nav">{label}</Text>
            </Link>
          ))}
        </View>
        <Text className="ksm-fine">
          © {new Date().getFullYear()} Kyle McAuliffe.
        </Text>
      </Wrapper>
    </View>
  );
}
