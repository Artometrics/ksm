import { useEffect, useRef, useState } from "react";
import { getBlogPosts, formatDate } from "@/lib/content";
import { postBanner, projectBanner } from "@/lib/banners";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { ProjectGrid, RowList, SpeedDial, V3Icon, type DialItem } from "@/components/V3";
import { byRecent, getCatalog } from "@/lib/catalog";

const FEATURED_PROJECTS = ["cardinal", "artometrics", "pantheon", "dawn", "gotha", "dwts", "twilda", "books", "hoops"];

/** Speed dial right under the banner: one tap to each section. */
const FRONT_DIALS: DialItem[] = [
  { id: "cardinal", title: "Cardinal", href: "/projects/cardinal", icon: "cardinal", art: projectBanner("cardinal").src },
  { id: "artometrics", title: "Artometrics", href: "/projects/artometrics", icon: "artometrics", art: "/images/banners/projects/artometrics.jpg" },
  { id: "journal", title: "Journal", href: "/blog", icon: "journal" },
  { id: "lab", title: "Lab", href: "/lab", icon: "lab" },
  { id: "projects", title: "Projects", href: "/projects", icon: "projects" },
  { id: "gallery", title: "Gallery", href: "/gallery", icon: "gallery" },
  { id: "library", title: "Library", href: "/library", icon: "library" },
  { id: "about", title: "About", href: "/about", icon: "about" },
];

export function HomeEditorial() {
  const posts = getBlogPosts();
  const headlineSlug = "the-economics-of-finally-making-a-video";
  const ordered = [
    ...posts.filter((post) => post.slug === headlineSlug),
    ...posts.filter((post) => post.slug !== headlineSlug),
  ];
  const slides = ordered.slice(0, 5);
  const catalog = getCatalog();
  const latest = catalog.filter((c) => c.kind !== "project" && c.kind !== "art").sort(byRecent).slice(0, 4);
  const work = FEATURED_PROJECTS.map((id) => catalog.find((c) => c.id === `project-${id}`)).filter(Boolean) as typeof catalog;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);
  const dragRef = useRef(0);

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
    <div className="ksm-editorial v2-home v3-home">
      {slide ? (
        <section
          className="v3-hero-wrap"
          aria-roledescription="carousel"
          aria-label="Headline articles"
          onMouseEnter={() => setPaused(true)}
          onFocus={() => setPaused(true)}
          onTouchStart={(e) => {
            touch.current = e.touches[0]?.clientX ?? null;
            setPaused(true);
          }}
          onTouchMove={(e) => {
            const start = touch.current;
            const now = e.touches[0]?.clientX;
            if (start == null || now == null) return;
            dragRef.current = now - start;
            setDrag(now - start);
          }}
          onTouchCancel={() => {
            dragRef.current = 0;
            touch.current = null;
            setDrag(0);
          }}
          onTouchEnd={() => {
            const dx = dragRef.current;
            dragRef.current = 0;
            touch.current = null;
            setDrag(0);
            if (Math.abs(dx) < 48) return;
            go(index + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="v3-hero-viewport">
            <div
              className={drag ? "v3-hero-track is-dragging" : "v3-hero-track"}
              style={{ transform: `translate3d(calc(${-index * 100}% + ${drag}px), 0, 0)` }}
            >
              {slides.map((item, i) => (
                <a
                  key={item.slug}
                  className="v3-hero"
                  href={`/blog/posts/${item.slug}`}
                  aria-hidden={i !== index}
                  tabIndex={i === index ? 0 : -1}
                  onClick={(e) => {
                    if (Math.abs(drag) > 8) e.preventDefault();
                  }}
                >
                  <img className="v3-hero-img" src={postBanner(item).src} alt="" draggable={false} />
                  <span className="v3-hero-scrim" />
                  <span className="v3-hero-kicker">
                    <V3Icon name="article" size={12} />
                    {item.tags?.[0] ?? "Journal"}
                    {item.pubDate ? ` · ${formatDate(item.pubDate)}` : ""}
                  </span>
                  <h2 className="v3-hero-title">{item.title}</h2>
                </a>
              ))}
            </div>
          </div>
          {slides.length > 1 ? (
            <div className="v3-hero-controls">
              <button type="button" className="v3-mini-arrow" aria-label="Previous article" onClick={() => go(index - 1)}>
                <ChevronLeft size={18} color="currentColor" strokeWidth={2} />
              </button>
              {slides.map((item, i) => (
                <button
                  key={item.slug}
                  type="button"
                  aria-current={i === index}
                  aria-label={`Show ${item.title}`}
                  className={i === index ? "v3-dot is-on" : "v3-dot"}
                  onClick={() => go(i)}
                />
              ))}
              <button type="button" className="v3-mini-arrow" aria-label="Next article" onClick={() => go(index + 1)}>
                <ChevronRight size={18} color="currentColor" strokeWidth={2} />
              </button>
            </div>
          ) : null}
        </section>
      ) : null}

      <SpeedDial items={FRONT_DIALS} label="Sections" />

      <section className="v3-strip" aria-labelledby="home-latest">
        <header className="v3-strip-head">
          <h2 id="home-latest" className="v3-h2">
            <V3Icon name="update" size={16} /> Latest
          </h2>
          <a className="v3-chip" href="/library">See all</a>
        </header>
        <RowList items={latest} label="Latest pieces" />
      </section>

      <section className="v3-strip" aria-labelledby="home-projects">
        <header className="v3-strip-head">
          <h2 id="home-projects" className="v3-h2">
            <V3Icon name="projects" size={16} /> Projects
          </h2>
          <a className="v3-chip" href="/projects">All projects</a>
        </header>
        <ProjectGrid items={work} label="Projects" />
      </section>
    </div>
  );
}
