import { useEffect, useRef, useState } from "react";
import { getBlogPosts, formatDate } from "@/lib/content";
import { postBanner, projectBanner, readingMinutes } from "@/lib/banners";
import { getProjectById } from "@/lib/projects";
import { V2Banner } from "@/components/V2Banner";
import { ExploreUniverse } from "@/components/ExploreUniverse";

/** Six front tiles. About sits bottom-right, as Kyle asked. */
const FRONT_DIALS = [
  { id: "projects", title: "Projects", line: "The work", href: "/projects", art: "/images/banners/projects/artometrics.jpg" },
  { id: "journal", title: "Journal", line: "Articles", href: "/blog", art: "/images/banners/the-economics-of-finally-making-a-video.jpg" },
  { id: "lab", title: "Lab", line: "Reports", href: "/lab", art: "/images/banners/projects/lab-log.jpg" },
  { id: "gallery", title: "Gallery", line: "Albums", href: "/gallery", art: "/images/banners/moodboard-2025-07.jpg" },
  { id: "moodboard", title: "Moodboard", line: "References", href: "/moodboard", art: "/images/banners/moodboard-2025-04.jpg" },
  { id: "about", title: "About", line: "Kyle", href: "/about", art: "/images/banners/projects/ksm.jpg" },
] as const;

const FEATURED_PROJECTS = ["cardinal", "artometrics", "pantheon", "dawn", "gotha", "dwts"];

export function HomeEditorial() {
  const posts = getBlogPosts();
  const headlineSlug = "the-economics-of-finally-making-a-video";
  const ordered = [
    ...posts.filter((post) => post.slug === headlineSlug),
    ...posts.filter((post) => post.slug !== headlineSlug),
  ];
  const slides = ordered.slice(0, 5);
  const latest = ordered.slice(0, 6);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  const slide = slides[index];
  const go = (next: number) => {
    if (!slides.length) return;
    setPaused(true);
    setIndex((next + slides.length) % slides.length);
  };

  return (
    <div className="ksm-editorial v2-home">
      {slide ? (
        <section
          className="v2-hero-carousel"
          aria-roledescription="carousel"
          aria-label="Headline articles"
          onMouseEnter={() => setPaused(true)}
          onFocus={() => setPaused(true)}
          onTouchStart={(e) => {
            touch.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const start = touch.current;
            const end = e.changedTouches[0]?.clientX;
            touch.current = null;
            if (start == null || end == null || Math.abs(end - start) < 48) return;
            go(index + (end < start ? 1 : -1));
          }}
        >
          <div key={slide.slug} className="v2-hero-slide">
            <V2Banner
              src={postBanner(slide).src}
              href={`/blog/posts/${slide.slug}`}
              kicker={`${slide.tags?.[0] ?? "Journal"}${slide.pubDate ? ` · ${formatDate(slide.pubDate)}` : ""}`}
              title={slide.title}
              subtitle={slide.description}
              size="hero"
            />
          </div>
          {slides.length > 1 ? (
            <div className="v2-hero-controls">
              <button
                type="button"
                className="v2-arrow v2-press"
                aria-label="Previous article"
                onClick={() => go(index - 1)}
              >
                ‹
              </button>
              <div className="v2-dots" role="tablist" aria-label="Headline slides">
                {slides.map((item, i) => (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show ${item.title}`}
                    className={i === index ? "v2-dot is-on" : "v2-dot"}
                    onClick={() => go(i)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="v2-arrow v2-press"
                aria-label="Next article"
                onClick={() => go(index + 1)}
              >
                ›
              </button>
            </div>
          ) : null}
        </section>
      ) : null}

      <nav className="v2-dials" aria-label="Sections">
        {FRONT_DIALS.map((item) => (
          <a key={item.id} className={`v2-dial v2-dial--${item.id} v2-press`} href={item.href}>
            <img className="v2-dial-art" src={item.art} alt="" loading="lazy" />
            <span className="v2-dial-copy">
              <span className="v2-dial-title">{item.title}</span>
              <span className="v2-dial-line">{item.line}</span>
            </span>
          </a>
        ))}
      </nav>

      <section className="v2-box" aria-labelledby="home-projects">
        <header className="v2-box-head">
          <h2 id="home-projects" className="v2-section-title">
            Featured <em>projects</em>
          </h2>
          <a className="v2-chip v2-press" href="/projects">
            All projects
          </a>
        </header>
        <div className="v2-card-grid">
          {FEATURED_PROJECTS.map((id) => {
            const item = getProjectById(id);
            if (!item) return null;
            return (
              <V2Banner
                key={id}
                src={projectBanner(id, item.cover).src}
                href={`/projects/${id}`}
                kicker={item.tags?.[0] ?? "Project"}
                title={item.title}
                subtitle={item.line}
                size="card"
                as="h3"
              />
            );
          })}
        </div>
      </section>

      <section className="v2-box" aria-labelledby="home-articles">
        <header className="v2-box-head">
          <h2 id="home-articles" className="v2-section-title">
            Latest <em>articles</em>
          </h2>
          <a className="v2-chip v2-press" href="/blog">
            The journal
          </a>
        </header>
        <ul className="v2-article-grid">
          {latest.map((post) => (
            <li key={post.slug}>
              <a className="v2-article-card v2-press" href={`/blog/posts/${post.slug}`}>
                <img className="v2-article-art" src={postBanner(post).src} alt="" loading="lazy" />
                <span className="v2-article-copy">
                  <span className="v2-kicker v2-kicker--red">{post.tags?.[0] ?? "Journal"}</span>
                  <span className="v2-article-title">{post.title}</span>
                  {post.description ? (
                    <span className="v2-article-line">{post.description}</span>
                  ) : null}
                  <span className="v2-article-meta">
                    {post.pubDate ? formatDate(post.pubDate) : ""} · {readingMinutes(post.body)} min read
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="v2-box">
        <ExploreUniverse />
      </section>
    </div>
  );
}
