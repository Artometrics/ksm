import Head from "expo-router/head";
import { CategoryPage } from "@/components/CategoryPage";

export default function BlogIndex() {
  return (
    <>
      <Head>
        <title>Journal · Kyle McAuliffe</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="Articles, notes, videos, and weekend updates, newest first." />
      </Head>
      <CategoryPage title="Journal" icon="journal" path="/blog" kinds={["article", "video", "update"]} />
    </>
  );
}
