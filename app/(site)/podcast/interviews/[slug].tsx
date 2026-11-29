import { SiteRedirect } from "@/components/SiteRedirect";

export async function generateStaticParams() {
  return [];
}

export default function PodcastEpisodeScreen() {
  return <SiteRedirect href="/" title="Kyle McAuliffe" />;
}
