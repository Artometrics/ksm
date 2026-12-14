import type { ProjectHub } from "@/lib/projectHubs";
import { NfpGrainShaderAccent } from "@/components/NfpGrainShaderAccent";
import { nfpTileMarkSrc } from "@/lib/nfpTileMarks";

type Props = {
  hub: ProjectHub;
};

export function ProjectHubNewspaper({ hub }: Props) {
  const enter = hub.enter;

  return (
    <div
      className={`ksm-nfp ksm-nfp--weekly ksm-nfp--fit-screen ksm-nfp--with-grain ksm-nfp--hub ${hub.markClass}`}
    >
      <NfpGrainShaderAccent />
      <header className="ksm-nfp-top ksm-nfp-top--hub">
        <a href="/" className="ksm-nfp-icon-btn ksm-nfp-hub-back" aria-label="Back to home">
          ←
        </a>
        <div className="ksm-nfp-brand">
          <span className="ksm-nfp-hub-kicker">Project</span>
        </div>
        <span className="ksm-nfp-icon-btn" aria-hidden />
      </header>

      <main className="ksm-nfp-hub-main">
        <div className="ksm-nfp-hub-mark-wrap ksm-nfp-zine-surface">
          {hub.logoSrc ? (
            <img className="ksm-nfp-hub-mark" src={hub.logoSrc} alt="" />
          ) : hub.markId ? (
            <img className="ksm-nfp-hub-mark" src={nfpTileMarkSrc(hub.markId)} alt="" />
          ) : hub.letterMark ? (
            <span className={`ksm-nfp-hub-letter ${hub.letterClass ?? ""}`} aria-hidden>
              {hub.letterMark}
            </span>
          ) : null}
        </div>

        <h1 className="ksm-nfp-hub-title">{hub.title}</h1>
        <p className="ksm-nfp-hub-copy">{hub.copy}</p>

        {enter ? (
          <a
            className="ksm-nfp-hub-enter"
            href={enter.href}
            {...(enter.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {enter.label ?? "Enter"}
          </a>
        ) : null}
      </main>
    </div>
  );
}