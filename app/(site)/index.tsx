import Head from "expo-router/head";
import { HomeNewspaper } from "@/components/HomeNewspaper";
import { PageSeo } from "@/components/PageSeo";
import { getBlogPost } from "@/lib/content";
import { siteFlags } from "@/lib/visibility";
import { postBanner, socialImage } from "@/lib/banners";

export default function HomeScreen() {
  const post = getBlogPost(siteFlags.featuredPost);
  const og =
    siteFlags.featuredPost === "show-your-process"
      ? "/images/og/show-your-process.webp"
      : post
        ? post.heroImage || postBanner(post).src
        : "/images/brand/hero-cover.jpg";
  const title = post?.title ?? "Kyle McAuliffe";
  const description =
    post?.description ??
    "Essays and work from Kyle McAuliffe.";

  return (
    <>
      <Head>
        <title>{`${title} · Kyle McAuliffe`}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`https://kylesmcauliffe.com${socialImage(og)}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`https://kylesmcauliffe.com${socialImage(og)}`} />
      </Head>
      <PageSeo
        title={title}
        description={description}
        path="/"
        image={socialImage(og)}
        type="article"
      />
      <HomeNewspaper />
    </>
  );
}