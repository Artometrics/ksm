import Head from "expo-router/head";
import { SearchPage } from "@/components/SearchPage";

export default function SearchScreen() {
  return (
    <>
      <Head>
        <title>Search · Kyle McAuliffe</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="Search Kyle McAuliffe's articles, videos, projects, and lab reports." />
      </Head>
      <SearchPage />
    </>
  );
}
