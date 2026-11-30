import type { ProjectPage } from "@/data/project-pages";
import { getProjectEssay, type ProjectEssay } from "@/data/projectEssays";
import { ImageCarousel } from "@/components/ImageCarousel";
import { isPublicLaunchUrl } from "@/lib/projects";
import { creditLine, projectBanner } from "@/lib/banners";
import { CoverHero, LinkGrid, ShareRow, SpeedDial, type DialItem } from "@/components/V3";

/** Cardinal's own speed dial: each update opens its spot on the weekend page. */
const UPDATE_DIALS: Record<string, DialItem[]> = {
  cardinal: [
    { id: "trailer", title: "Trailer v0.1", href: "/blog/posts/weekend-work-cardinal#trailer-v0-1", icon: "trailer", art: "/media/weekend-2026-11-29/cardinal-trailer-v0.1.jpg" },
    { id: "recap", title: "1-min recap", href: "/blog/posts/weekend-work-cardinal#one-minute-recap-v2", icon: "recap", art: "/media/weekend-2026-11-29/cardinal-recap-v2.jpg" },
    { id: "promontory", title: "Promontory", href: "/blog/posts/weekend-work-cardinal#promontory", icon: "scene", art: "/media/weekend-2026-11-29/cardinal-promontory.jpg" },
    { id: "plot-grid", title: "Plot grid v3", href: "/blog/posts/weekend-work-cardinal#plot-grid-v3", icon: "grid", art: "/media/weekend-2026-11-29/cardinal/plot-grid-v3-page1.png" },
    { id: "weekend", title: "Weekend update", href: "/blog/posts/weekend-work-cardinal", icon: "update" },
    { id: "economics", title: "Making a video", href: "/blog/posts/the-economics-of-finally-making-a-video", icon: "article" },
    { id: "reading-room", title: "Reading room", href: "https://cardinal-510519.web.app", icon: "book", external: true },
    { id: "quest", title: "Cardinal Quest", href: "/projects/cardinal-quest", icon: "map" },
  ],
};

function Links({
  cta,
  links,
}: {
  cta?: { label: string; href: string };
  links?: { label: string; href: string }[];
}) {
  const all = [
    cta && isPublicLaunchUrl(cta.href) ? cta : null,
    ...(links ?? []),
  ].filter(Boolean) as { label: string; href: string }[];
  return <LinkGrid links={all} />;
}

function EssayView({ essay }: { essay: ProjectEssay }) {
  return (
    <article className="ksm-essay">
      <CoverHero src={projectBanner(essay.slug).src} title={essay.title} sub={essay.tagline} />
      <div className="v3-essay-tools">
        <ShareRow title={essay.title} path={`/projects/${essay.slug}`} />
      </div>
      {UPDATE_DIALS[essay.slug] ? (
        <section className="v3-strip" aria-label={`${essay.title} updates`}>
          <h2 className="v3-h2">Updates</h2>
          <SpeedDial items={UPDATE_DIALS[essay.slug]} label={`${essay.title} updates`} />
        </section>
      ) : null}
      <header className="ksm-essay-head v2-essay-head">
        {essay.primaryCta && isPublicLaunchUrl(essay.primaryCta.href) ? (
          <a
            className="ksm-essay-cta"
            href={essay.primaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {essay.primaryCta.label}
          </a>
        ) : null}
      </header>

      {essay.gallery?.length ? <ImageCarousel slides={essay.gallery} /> : null}

      {essay.sections.map((section) => (
        <section key={section.title} className="ksm-essay-section">
          <h2 className="v3-section-h">{section.title}</h2>
          {section.gallery?.length ? <ImageCarousel slides={section.gallery} /> : null}
          {section.paragraphs.map((paragraph, i) => (
            <p key={`${section.title}-${i}`} className="ksm-essay-p">
              {paragraph}
            </p>
          ))}
          {section.books?.length ? (
            <ol className="ksm-book-series">
              {section.books.map((book) => (
                <li key={book.title}>
                  <strong>
                    {book.volume ? `${book.volume} — ${book.title}` : book.title}
                  </strong>
                  {book.hook ? <span className="ksm-book-hook">{book.hook}</span> : null}
                </li>
              ))}
            </ol>
          ) : null}
        </section>
      ))}

      <Links cta={essay.primaryCta} links={essay.links} />

      {essay.sources.length ? (
        <section className="ksm-essay-section">
          <h2 className="v3-section-h">Sources</h2>
          <ul className="ksm-essay-sources">
            {essay.sources.map((source) => (
              <li key={source.label}>
                {source.date ? <span className="ksm-card-year">{source.date}</span> : null}{" "}
                {source.href ? (
                  <a href={source.href} {...(/^[a-z]+:/i.test(source.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {source.label}
                  </a>
                ) : (
                  source.label
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {creditLine(projectBanner(essay.slug).credit) ? (
        <p className="v2-credit">{creditLine(projectBanner(essay.slug).credit)}</p>
      ) : null}
    </article>
  );
}

export function ProjectConceptPage({
  page,
  slug,
}: {
  page?: ProjectPage;
  slug?: string;
}) {
  const essay = getProjectEssay(slug ?? page?.slug ?? "");
  if (essay) return <EssayView essay={essay} />;
  if (!page) return null;

  return (
    <article className="ksm-essay">
      <CoverHero src={page.heroImage || projectBanner(page.slug).src} title={page.title} sub={page.tagline} />
      <div className="v3-essay-tools">
        <ShareRow title={page.title} path={`/projects/${page.slug}`} />
      </div>
      <section className="ksm-essay-section">
        {page.overview.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="ksm-essay-p">
            {paragraph}
          </p>
        ))}
      </section>
      <Links cta={page.primaryCta} links={page.secondaryLinks} />
    </article>
  );
}
