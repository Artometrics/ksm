import { Link, useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import { ArticleBody } from "@/components/ArticleBody";
import { ImageCarousel } from "@/components/ImageCarousel";
import { formatAuthorName, formatDate, getLabReport, getLabReports } from "@/lib/content";
import { V2Banner } from "@/components/V2Banner";
import { labCoverSrc, labShots } from "@/lib/labMedia";
import { paramString } from "@/lib/params";

export async function generateStaticParams() {
  return getLabReports().map((report) => ({ slug: report.slug }));
}

export default function LabReportScreen() {
  const params = useLocalSearchParams<{ slug: string | string[] }>();
  const slug = paramString(params.slug);
  const report = getLabReport(slug);

  if (!report) {
    return (
      <>
        <Head>
          <title>Report not found · Kyle McAuliffe</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="ksm-page-sheet ksm-journal">
          <h1 className="ksm-headline ksm-sheet-title">Report not found</h1>
          <p className="ksm-lede">
            <Link href="/lab">Back to lab reports</Link>
          </p>
        </div>
      </>
    );
  }

  const author = report.author
    ? formatAuthorName(String(report.author))
    : "Kyle McAuliffe";
  const shots = labShots(report.slug);

  return (
    <>
      <Head>
        <title>{`${report.title} · Kyle McAuliffe`}</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content={report.description} />
        <meta property="og:title" content={report.title} />
        <meta property="og:description" content={report.description} />
        <meta property="og:type" content="article" />
      </Head>
      <div className="ksm-page-sheet ksm-journal">
        <V2Banner
          src={labCoverSrc(report.slug)}
          kicker={`Lab report${report.disposition ? ` · ${report.disposition}` : ""}`}
          title={report.title}
          subtitle={report.description}
          size="hero"
          as="h1"
        />
        <p className="v2-byline">
          <span>
            By <strong>{author}</strong>
          </span>
          {report.pubDate ? <span>{formatDate(report.pubDate)}</span> : null}
          <Link href="/lab">All lab reports</Link>
        </p>
        {shots.length ? <ImageCarousel slides={shots} /> : null}
        <ArticleBody html={report.body} />
        <p className="ksm-lede">
          <Link href="/lab">All lab reports</Link>
        </p>
      </div>
    </>
  );
}
