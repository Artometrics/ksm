import Head from "expo-router/head";
import { Link } from "expo-router";
import { ABOUT_PORTRAIT, LIFE_GALLERY } from "@/data/lifePhotos";
import { isHiddenPath } from "@/lib/visibility";
import {
  getProjectById,
  isDisplayArt,
  publicLaunchHref,
  type ProjectRecord,
} from "@/lib/projects";

const LINKS = [
  ["Artometrics about page", "https://artometrics.com/about"],
  ["Artometrics on GitHub", "https://github.com/Artometrics"],
  ["Kyle McAuliffe on GitHub", "https://github.com/kylesmcauliffe"],
  ["Artometrics on YouTube", "https://www.youtube.com/@artometrics"],
  ["Kyle McAuliffe on LinkedIn", "https://www.linkedin.com/in/kylesmcauliffe"],
] as const;

const GROUPS: { label: string; ids: string[] }[] = [
  { label: "Writing", ids: ["cardinal"] },
  { label: "Research", ids: ["artometrics", "lab-log", "games"] },
  { label: "Games", ids: ["pantheon", "nightlight", "cardinal-quest", "questroad", "knightmare"] },
  { label: "Apps", ids: ["dawn", "style-lab", "ksm"] },
];

function rowsFor(ids: string[]) {
  return ids
    .map((id) => getProjectById(id))
    .filter((item): item is ProjectRecord => Boolean(item));
}

export default function AboutScreen() {
  return (
    <>
      <Head>
        <title>About · Kyle McAuliffe</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="ksm-page-sheet ksm-about v2-about">
        <header className="v2-about-hero">
          <img className="v2-about-blur" src={ABOUT_PORTRAIT.src} alt="" aria-hidden="true" />
          <img className="v2-about-photo" src={ABOUT_PORTRAIT.src} alt={ABOUT_PORTRAIT.alt} />
          <div className="v2-about-title">
            <p className="v2-kicker">About</p>
            <h1 className="v2-banner-title">Kyle McAuliffe</h1>
            <p className="v2-banner-sub">Founder &amp; CEO, Artometrics</p>
          </div>
        </header>

        <section className="v2-box v2-about-bio" aria-labelledby="about-bio">
          <h2 id="about-bio" className="v2-section-title">
            The <em>short</em> version
          </h2>
          {/* Placeholder bio built only from facts already on this site. Kyle is sending his own. */}
          <p className="v2-lead">
            I founded and edit Artometrics, an independent data-journalism studio on culture,
            place, history, persona, and power.
          </p>
          <p>
            This site is the notebook for that work and the other public projects: Cardinal, a
            book on the Stanford corridor; Pantheon, a historical 3D fighter that runs in the
            browser; Dawn, a pixel-art village of agents; and the lab reports that record how each
            one was made.
          </p>
          <p className="v2-about-jump">
            <a className="v2-chip v2-press" href="#work">Work on file</a>
            <a className="v2-chip v2-press" href="#record">Record</a>
            <a className="v2-chip v2-press" href="#reach">Reach</a>
          </p>
        </section>

        <details className="v2-fold ksm-about-life">
          <summary>
            <span className="v2-section-title">Pictures <em>on file</em></span>
          </summary>
          <div className="ksm-about-life-grid">
            {LIFE_GALLERY.map((photo) => (
              <figure key={photo.slug} className="ksm-about-figure">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </details>

        <section id="work" className="v2-box ksm-about-work" aria-labelledby="about-work">
          <h2 id="about-work" className="v2-section-title">
            Work <em>on file</em>
          </h2>
          {GROUPS.map((group, gi) => (
            <details key={group.label} className="v2-fold ksm-about-group" open={gi === 0}>
              <summary>
                <h3 className="ksm-about-group-title">{group.label}</h3>
              </summary>
              <div className="ksm-about-directory">
                {rowsFor(group.ids).map((item) => {
                  const launch = publicLaunchHref(item);
                  return (
                    <article key={item.id} className="ksm-about-row">
                      {isDisplayArt(item.cover) ? (
                        <img className="ksm-about-thumb" src={item.cover} alt="" />
                      ) : (
                        <span className="ksm-about-thumb ksm-about-thumb--empty">No art on file</span>
                      )}
                      <div className="ksm-about-row-copy">
                        <h4 className="ksm-about-row-title">{item.title}</h4>
                        <p className="ksm-about-row-line">{item.line}</p>
                        <p className="ksm-about-row-links">
                          <Link href={`/projects/${item.id}` as "/projects"}>Project page</Link>
                          {launch ? (
                            <a href={launch} target="_blank" rel="noopener noreferrer">
                              Open live
                            </a>
                          ) : (
                            <span>No public play link</span>
                          )}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </details>
          ))}
        </section>

        <section id="record" className="v2-box ksm-about-record" aria-labelledby="about-record">
          <h2 id="about-record" className="v2-section-title">
            The <em>record</em>
          </h2>
          <div className="ksm-about-record-grid">
            <article className="ksm-note">
              <h3>CV</h3>
              <p>The CV lists the projects recorded on this site.</p>
              <Link href="/cv">Open the CV page</Link>
            </article>
            <article className="ksm-note">
              <h3>Journal</h3>
              <p>Published notes, and drafts that are still drafts.</p>
              <Link href="/blog">Open the journal</Link>
            </article>
            {isHiddenPath("/now") ? null : (
              <article className="ksm-note">
                <h3>Now</h3>
                <p>Dated notes from Cardinal, Dawn, and Artometrics.</p>
                <Link href="/now">Open the dated notes</Link>
              </article>
            )}
          </div>
        </section>

        <section id="reach" className="v2-box" aria-labelledby="about-reach">
          <h2 id="about-reach" className="v2-section-title">
            Reach <em>out</em>
          </h2>
          <ul className="ksm-about-reach">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
