import { useEffect, useRef } from "react";
import { Slot, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  View,
  type ViewStyle,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { SiteSidebar } from "@/components/SiteSidebar";
import { MobileBottomChrome } from "@/components/MobileBottomChrome";
import { SiteFooter } from "@/components/SiteFooter";
import { ViewTransitions } from "@/components/ViewTransitions";
import { DesktopUtility } from "@/components/DesktopUtility";
import { SiteHeader } from "@/components/SiteHeader";
import { CloudSky } from "@/components/CloudSky";
import { MenuOverlay } from "@/components/MenuOverlay";
import { ChromeProvider, useChrome } from "@/lib/chrome";
import { isProjectHubSlug } from "@/lib/projectHubs";
import { LaunchQueryProvider } from "@/lib/launchQuery";
import { ThemeProvider, useTheme } from "@/lib/theme";

function SiteChrome() {
  const pathname = usePathname();
  const { setScrollY, setMenuOpen } = useChrome();
  const { mode } = useTheme();
  const scrollRef = useRef<ScrollView>(null);
  const isHome = pathname === "/" || pathname === "/index";
  const isBlogPost = pathname.startsWith("/blog/posts/");
  const hubSlugMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
  const isProjectHub =
    hubSlugMatch != null && isProjectHubSlug(decodeURIComponent(hubSlugMatch[1]));
  const isLauncher = pathname === "/launcher";
  const isOneScreenNewspaper = isHome || isProjectHub;
  // Monochrome newspaper shell: home, project hubs, and blog posts (the essay).
  const isNewspaperHome = isHome || isBlogPost || isProjectHub;
  // The old launcher keeps its own chrome but gets the monochrome paper and ink.
  const isMonoPaper = isNewspaperHome || isLauncher;
  const organizedChrome =
    pathname === "/about" ||
    pathname === "/blog" ||
    pathname.startsWith("/blog/") ||
    pathname === "/lab" ||
    pathname.startsWith("/lab/") ||
    pathname === "/now";

  useEffect(() => {
    setMenuOpen(false);
    setScrollY(0);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    if (Platform.OS === "web" && typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [pathname, setMenuOpen, setScrollY]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollY(e.nativeEvent.contentOffset.y);
  };

  const pageStyle: ViewStyle = {
    flex: 1,
    backgroundColor: "transparent",
    ...(Platform.OS === "web"
      ? { minHeight: "100dvh", width: "100%", maxWidth: "100%" }
      : {}),
  };

  const frameStyle: ViewStyle = {
    flex: 1,
    minHeight: 0,
    width: "100%",
    backgroundColor: "transparent",
  };

  const mainStyle: ViewStyle = {
    flex: 1,
    minHeight: 0,
    width: "100%",
    minWidth: 0,
  };

  return (
    <SafeAreaView
      className={
        isNewspaperHome
          ? "ksm-page ksm-page--newspaper flex-1"
          : isMonoPaper
            ? "ksm-page ksm-page--mono flex-1"
            : "ksm-page flex-1"
      }
      style={pageStyle}
      edges={["top"]}
    >
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      {isNewspaperHome ? null : <CloudSky />}
      <View className="ksm-frame" style={frameStyle}>
        {isNewspaperHome ? null : <SiteSidebar />}
        <View className="ksm-main" style={mainStyle}>
        {isNewspaperHome ? null : <SiteHeader />}
        {isNewspaperHome ? null : <DesktopUtility />}
        <ScrollView
          ref={scrollRef}
          className="flex-1"
          style={{ flex: 1, minHeight: 0, backgroundColor: "transparent" }}
          contentContainerClassName={isOneScreenNewspaper ? "grow" : "grow pb-6"}
          contentContainerStyle={
            Platform.OS === "web"
              ? isOneScreenNewspaper
                ? { flexGrow: 1, height: "100dvh", maxHeight: "100dvh", overflow: "hidden" }
                : { flexGrow: 1 }
              : undefined
          }
          scrollEnabled={!isOneScreenNewspaper}
          onScroll={onScroll}
          scrollEventThrottle={32}
          keyboardShouldPersistTaps="handled"
        >
          <Slot />
          {isNewspaperHome ? null : <SiteFooter />}
        </ScrollView>
        </View>
      </View>
      {isNewspaperHome ? null : <MenuOverlay />}
      {isNewspaperHome ? null : <MobileBottomChrome />}
      <ViewTransitions />
    </SafeAreaView>
  );
}

export default function SiteLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LaunchQueryProvider>
          <ChromeProvider>
            <SiteChrome />
          </ChromeProvider>
        </LaunchQueryProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
