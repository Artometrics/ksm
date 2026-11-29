import { Redirect, type Href } from "expo-router";
import Head from "expo-router/head";

export function SiteRedirect({
  href,
  title,
}: {
  href: Href;
  title?: string;
}) {
  const path = String(href);
  return (
    <>
      <Head>
        <title>{title ?? "Kyle McAuliffe"}</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta httpEquiv="refresh" content={`0; url=${path}`} />
      </Head>
      <Redirect href={href} />
    </>
  );
}
