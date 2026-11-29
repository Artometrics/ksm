import { SiteRedirect } from "@/components/SiteRedirect";

export async function generateStaticParams() {
  return [];
}

export default function AuthorScreen() {
  return <SiteRedirect href="/" title="Kyle McAuliffe" />;
}
