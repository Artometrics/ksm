import Head from "expo-router/head";
import { LibraryPage } from "@/components/LibraryPage";

export default function LibraryScreen() {
  return (
    <>
      <Head>
        <title>Library · Kyle McAuliffe</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="Everything on the site in one list: articles, videos, updates, projects, lab, and art." />
      </Head>
      <LibraryPage />
    </>
  );
}
