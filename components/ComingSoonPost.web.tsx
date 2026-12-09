import Head from "expo-router/head";
import { formatComingLabel } from "@/lib/postGate";

type Props = {
  title: string;
  releaseDate?: string | null;
};

export function ComingSoonPost({ title, releaseDate }: Props) {
  const label = formatComingLabel(releaseDate ?? null);

  return (
    <>
      <Head>
        <title>{`${title} · Coming soon · Kyle McAuliffe`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="ksm-nfp ksm-nfp--soon">
        <p className="ksm-nfp-soon-kicker">Coming soon</p>
        <h1 className="ksm-nfp-soon-title">{title}</h1>
        <p className="ksm-nfp-soon-meta">{label}</p>
        <p className="ksm-nfp-soon-back">
          <a href="/">Back to home</a>
        </p>
      </div>
    </>
  );
}