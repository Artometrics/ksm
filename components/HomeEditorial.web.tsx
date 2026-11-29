import { useEffect, useState } from "react";
import { ABOUT_PORTRAIT, LIFE_PHOTOS } from "@/data/lifePhotos";
import { getBlogPosts, formatDate, type BlogPost } from "@/lib/content";

const FRONT_DIALS = [
  { id: "bio", title: "Bio", href: "#bio" },
  { id: "mission", title: "Mission", href: "#mission" },
  { id: "photos", title: "Photos", href: "#photos" },
  { id: "articles", title: "Articles", href: "#articles" },
  { id: "projects", title: "Projects", href: "/projects" },
  { id: "journal", title: "Journal", href: "/blog" },
] as const;

const ABOUT_LEDE =
  "Founder and editor of Artometrics. This site is the notebook for that work and the other public projects.";

function postThumb(post: BlogPost): string | undefined {
  if (post.heroImage) return post.heroImage;
  if (typeof post.image === "object" && post.image && "url" in post.image) {
    return String((post.image as { url?: string }).url);
  }
  return undefined;
}

export function HomeEditorial() {
  const posts = getBlogPosts();
  const headlineSlug = "the-economics-of-finally-making-a-video";
  const headline = posts.filter((post) => post.slug === headlineSlug);
  const remainder = posts.filter((post) => post.slug !== headlineSlug);
  const ordered = [...headline, ...remainder];
  const slides = ordered.slice(0, 5);
  const related = ordered.slice(0, 6);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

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
    <div className="ksm-editorial">
      <div className="ksm-home-front">
        {slide ? (
          <section
            className="ksm-home-hero"
            aria-roledescription="carousel"
            aria-label="Headline articles"
            onMouseEnter={() => setPaused(true)}
            onFocus={() => setPaused(true)}
          >
            <a className="ksm-home-hero-hit" href={`/blog/posts/${slide.slug}`}>
              {postThumb(slide) ? (
                <img src={postThumb(slide)} alt="" className="ksm-home-hero-art" />
              ) : (
                <span className="ksm-home-hero-art ksm-home-hero-art--empty" />
              )}
              <span className="ksm-home-hero-copy">
                <span className="ksm-kicker">
                  {slide.tags?.[0] ?? "Journal"}
                  {slide.pubDate ? ` · ${formatDate(slide.pubDate)}` : ""}
                </span>
                <span className="ksm-home-hero-title">{slide.title}</span>
                {slide.description ? (
                  <span className="ksm-lede">{slide.description}</span>
                ) : null}
              </span>
            </a>
            {slides.length > 1 ? (
              <div className="ksm-home-hero-controls">
                <button
                  type="button"
                  className="ksm-pixel-btn"
                  aria-label="Previous article"
                  onClick={() => go(index - 1)}
                >
                  Prev
                </button>
                <div className="ksm-home-hero-dots" role="tablist" aria-label="Headline slides">
                  {slides.map((item, i) => (
                    <button
                      key={item.slug}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Show ${item.title}`}
                      className={
                        i === index
                          ? "ksm-home-hero-dot ksm-home-hero-dot--on"
                          : "ksm-home-hero-dot"
                      }
                      onClick={() => go(i)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="ksm-pixel-btn"
                  aria-label="Next article"
                  onClick={() => go(index + 1)}
                >
                  Next
                </button>
              </div>
            ) : null}
          </section>
        ) : null}

        <nav className="ksm-dial-grid ksm-home-front-dials" aria-label="Fast dials">
          {FRONT_DIALS.map((item) => (
            <a key={item.id} className="ksm-dial ksm-dial--home" href={item.href}>
              <span className="ksm-dial-title">{item.title}</span>
            </a>
          ))}
        </nav>
      </div>

      <section id="bio" className="ksm-editorial-block" aria-labelledby="home-bio">
        <h2 id="home-bio" className="ksm-section">
          Bio
        </h2>
        <div className="ksm-editorial-bio">
          <img
            className="ksm-about-portrait"
            src={ABOUT_PORTRAIT.src}
            alt={ABOUT_PORTRAIT.alt}
          />
          <div>
            <h3 className="ksm-headline">Kyle McAuliffe</h3>
            <p className="ksm-lede">{ABOUT_LEDE}</p>
          </div>
        </div>
      </section>

      <section id="mission" className="ksm-editorial-block" aria-labelledby="home-mission">
        <h2 id="home-mission" className="ksm-section">
          Mission
        </h2>
        <p className="ksm-lede">{ABOUT_LEDE}</p>
      </section>

      <section id="photos" className="ksm-editorial-block" aria-labelledby="home-photos">
        <h2 id="home-photos" className="ksm-section">
          Photos
        </h2>
        <div className="ksm-about-life-grid">
          {LIFE_PHOTOS.map((photo) => (
            <figure key={photo.slug} className="ksm-about-figure">
              <img src={photo.src} alt={photo.alt} />
              {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      </section>

      <section id="articles" className="ksm-editorial-block" aria-labelledby="home-articles">
        <h2 id="home-articles" className="ksm-section">
          Related articles
        </h2>
        <ul className="ksm-home-read">
          {related.map((post) => (
            <li key={post.slug}>
              <a href={`/blog/posts/${post.slug}`}>
                {postThumb(post) ? (
                  <img src={postThumb(post)} alt="" className="ksm-home-read-art" />
                ) : null}
                <span className="ksm-home-read-title">{post.title}</span>
                {post.description ? (
                  <span className="ksm-home-read-line">{post.description}</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
