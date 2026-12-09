import { Text, View } from "react-native";
import { Link } from "expo-router";
import { Wrapper } from "@/components/Wrapper";
import { isHiddenPath } from "@/lib/visibility";

const LINKS = [
  ["/projects", "Projects"],
  ["/", "Home"],
  ["/launcher", "Launcher"],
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

/** Off-site profiles; open in a new tab. */
const SOCIAL = [
  ["https://artometrics.com", "Artometrics"],
  ["https://www.youtube.com/@artometrics", "YouTube"],
  ["https://www.linkedin.com/in/kylesmcauliffe", "LinkedIn"],
] as const;

/** react-native-web renders Text with href as <a>; these props are web-only. */
const webLink = (href: string) =>
  ({ href, hrefAttrs: { target: "_blank", rel: "noopener noreferrer" } }) as object;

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
        <View className="ksm-footer-social flex-row flex-wrap gap-4">
          {SOCIAL.map(([href, label]) => (
            <Text key={href} className="ksm-nav" role="link" {...webLink(href)}>
              {label}
            </Text>
          ))}
        </View>
        <Text className="ksm-fine">
          © {new Date().getFullYear()} Kyle McAuliffe.
        </Text>
      </Wrapper>
    </View>
  );
}
