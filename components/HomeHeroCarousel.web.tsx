import { useCallback, useEffect, useRef, useState } from "react";
import type { HomeHeroSlide } from "@/lib/homeHeroSlides";

const AUTO_MS = 7000;
const SWIPE_PX = 48;

type Props = {
  slides: HomeHeroSlide[];
};

export function HomeHeroCarousel({ slides }: Props) {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swipeLock = useRef(false);
  const count = slides.length;

  const go = useCallback(
    (next: number) => {
      if (!count) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reducedMotion || count < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => ((i + 1) % count + count) % count);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, count]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    touchStart.current = { x: t.clientX, y: t.clientY };
    swipeLock.current = false;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
    swipeLock.current = true;
    if (dx < 0) go(index + 1);
    else go(index - 1);
  };

  const onSlideClick = (e: React.MouseEvent) => {
    if (swipeLock.current) {
      e.preventDefault();
      swipeLock.current = false;
    }
  };

  return (
    <div className="ksm-nfp-hero-carousel-wrap">
      <div
        className="ksm-nfp-hero-carousel ksm-nfp-zine-surface"
        style={{ ["--hero-slides" as string]: String(count) }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="ksm-nfp-hero-viewport"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured stories"
        >
          <div
            className={`ksm-nfp-hero-track${reducedMotion ? " ksm-nfp-hero-track--instant" : ""}`}
            style={{
              width: `${count * 100}%`,
              transform: `translate3d(-${(index * 100) / count}%, 0, 0)`,
            }}
          >
            {slides.map((slide) => (
              <a
                key={slide.key}
                className="ksm-nfp-hero ksm-nfp-hero-slide"
                href={slide.href}
                target={slide.external ? "_blank" : undefined}
                rel={slide.external ? "noopener noreferrer" : undefined}
                onClick={onSlideClick}
                aria-hidden={slide.key !== slides[index]?.key}
                tabIndex={slide.key === slides[index]?.key ? 0 : -1}
              >
                <img className="ksm-nfp-hero-img" src={slide.image} alt="" />
                <span className="ksm-nfp-hero-scrim ksm-nfp-hero-scrim--banner" aria-hidden />
                <div className="ksm-nfp-hero-copy">
                  <span className="ksm-nfp-hero-kicker">{slide.category}</span>
                  <h2 className="ksm-nfp-hero-title">{slide.title}</h2>
                  {slide.description ? (
                    <p className="ksm-nfp-hero-dek">{slide.description}</p>
                  ) : null}
                </div>
              </a>
            ))}
          </div>
          {count > 1 ? (
            <div
              className="ksm-nfp-hero-dots ksm-nfp-hero-dots--overlay"
              role="tablist"
              aria-label="Choose featured story"
            >
              {slides.map((slide, i) => (
                <button
                  key={slide.key}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`${slide.category}: ${slide.title}`}
                  className={`ksm-nfp-hero-dot${i === index ? " ksm-nfp-hero-dot--active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    go(i);
                  }}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}