import Head from "expo-router/head";
import { Wrapper } from "@/components/Wrapper";
import { HomeLauncher } from "@/components/HomeLauncher";
import { HomeEditorial } from "@/components/HomeEditorial";
import { siteFlags } from "@/lib/visibility";

export default function HomeScreen() {
  const editorial = siteFlags.homeLayout === "editorial";

  return (
    <>
      <Head>
        <title>Home · Kyle McAuliffe</title>
        <meta
          name="description"
          content="Search, launch, and browse Kyle McAuliffe's projects."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <Wrapper variant="bleed" className="ksm-home-wrap">
        {editorial ? (
          <>
            <div className="ksm-home-editorial-only">
              <HomeEditorial />
            </div>
            <div className="ksm-home-launcher-only">
              <HomeLauncher />
            </div>
          </>
        ) : (
          <HomeLauncher />
        )}
      </Wrapper>
    </>
  );
}
