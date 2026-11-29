import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Head from "expo-router/head";
import { galleryItems } from "@/data/gallery";
import { BANNER_ART, PROJECT_BANNERS } from "@/data/banners";

type Photo = { id: string; title: string; src: string; caption: string; album: string };

type Album = { id: string; title: string; line: string; photos: Photo[] };

const byIds = (ids: string[], album: string): Photo[] =>
  ids
    .map((id) => galleryItems.find((item) => item.id === id))
    .filter((item): item is (typeof galleryItems)[number] => Boolean(item))
    .map((item) => ({
      id: item.id,
      title: item.title,
      src: item.src,
      caption: `${item.mood}. KSM Soul still, generated for this site.`,
      album,
    }));

const placed = new Set<string>();
const ALBUM_DEFS: { id: string; title: string; line: string; ids: string[] }[] = [
  { id: "black-and-white", title: "Black & White", line: "Monochrome covers and crops", ids: ["bw-profile", "bw-cover-cropped", "bw-concrete", "bw-square", "bw-eyes"] },
  { id: "crimson", title: "Crimson Editorial", line: "Red accents, flowers and the city", ids: ["magazine-crimson", "double-exposure-lilies", "foliage-crimson", "red-sun-city"] },
  { id: "studio", title: "Studio Experiments", line: "Light tests, glitches and formats", ids: ["turtleneck-studio", "glitch-attention", "eyes-strip-wide", "story-vertical"] },
];
const ALBUMS: Album[] = ALBUM_DEFS.map((def) => {
  def.ids.forEach((id) => placed.add(id));
  return { id: def.id, title: def.title, line: def.line, photos: byIds(def.ids, def.title) };
});
const leftovers = galleryItems.filter((item) => !placed.has(item.id)).map((item) => item.id);
if (leftovers.length) {
  ALBUMS.push({ id: "more", title: "More stills", line: "Everything else on file", photos: byIds(leftovers, "More stills") });
}
const bannerArt = [...Object.entries(BANNER_ART), ...Object.entries(PROJECT_BANNERS)]
  .filter(([, art]) => art.license !== "Original")
  .map(([id, art]) => ({
    id: `banner-${id}`,
    title: art.title,
    src: art.src,
    caption: `${art.artist}, ${art.date}. ${art.license}, via Wikimedia Commons. Used as banner art on this site.`,
    album: "Banner art",
  }));
ALBUMS.push({ id: "banner-art", title: "Banner Art", line: "Public-domain paintings used as banners", photos: bannerArt });

function wrapIndex(index: number, delta: number, length: number) {
  return (index + delta + length) % length;
}

export default function GalleryScreen() {
  const [albumId, setAlbumId] = useState<string | null>(null);
  const album = ALBUMS.find((item) => item.id === albumId) ?? null;
  const list: Photo[] = album?.photos ?? [];
  const [open, setOpen] = useState<Photo | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const openRef = useRef<Photo | null>(null);
  const wasOpen = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  openRef.current = open;

  const openIndex = open ? list.findIndex((item) => item.id === open.id) : -1;
  const total = list.length;

  const go = (delta: number) => {
    const current = openRef.current;
    if (!current) return;
    const index = list.findIndex((item) => item.id === current.id);
    if (index < 0) return;
    setOpen(list[wrapIndex(index, delta, list.length)]);
  };

  const close = () => setOpen(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
        return;
      }
      if (event.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = [
        ...root.querySelectorAll<HTMLElement>("button:not([disabled])"),
      ];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === first || !root.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !root.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, list]);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      setAlbumId(ALBUMS.some((item) => item.id === id) ? id : null);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    if (open && !wasOpen.current) {
      closeRef.current?.focus();
    }
    if (!open && wasOpen.current) {
      restoreRef.current?.focus();
    }
    wasOpen.current = Boolean(open);
  }, [open]);

  const onTouchStart = (event: { changedTouches: ArrayLike<{ clientX: number; clientY: number }> }) => {
    const touch = event.changedTouches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: { changedTouches: ArrayLike<{ clientX: number; clientY: number }> }) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    go(dx < 0 ? 1 : -1);
  };

  return (
    <>
      <Head>
        <title>Gallery · Kyle McAuliffe</title>
        <meta
          name="description"
          content="Pictures on file — brand, editorial, and identity stills."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="ksm-page-sheet v2-gallery">
        <header className="v2-page-head">
          <p className="v2-kicker v2-kicker--red">Gallery</p>
          <h1 className="v2-page-title">
            {album ? album.title : <>Albums <em>on file</em></>}
          </h1>
          <p className="v2-sub">
            {album ? album.line : "Pick an album. Tap any picture to open it."}
          </p>
          {album ? (
            <a className="v2-chip v2-press" href="#">
              ‹ All albums
            </a>
          ) : null}
        </header>
        {album ? (
          <div className="v2-thumb-grid">
            {album.photos.map((item) => (
              <button
                key={item.id}
                type="button"
                className="v2-thumb v2-press"
                onClick={(event) => {
                  restoreRef.current = event.currentTarget;
                  setOpen(item);
                }}
                aria-label={`Open ${item.title}`}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
                <span className="v2-thumb-title">{item.title}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="v2-album-grid">
            {ALBUMS.map((item) => (
              <a key={item.id} className="v2-album v2-press" href={`#${item.id}`}>
                <span className="v2-album-stack">
                  {item.photos.slice(0, 3).map((photo) => (
                    <img key={photo.id} src={photo.src} alt="" loading="lazy" />
                  ))}
                </span>
                <span className="v2-album-copy">
                  <span className="v2-album-title">{item.title}</span>
                  <span className="v2-album-line">
                    {item.line} · {item.photos.length} pictures
                  </span>
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
      {open && openIndex >= 0 && typeof document !== "undefined"
        ? createPortal(
        <>
          <button
            type="button"
            className="ksm-lightbox-back"
            aria-label="Close image"
            tabIndex={-1}
            onClick={close}
          />
          <div
            ref={dialogRef}
            className="ksm-lightbox v2-lightbox"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ksm-lightbox-caption"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <figure className="v2-lightbox-figure">
              <div className="v2-lightbox-frame">
                <img src={open.src} alt={open.title} />
                <button
                  ref={closeRef}
                  type="button"
                  className="v2-lightbox-x v2-press"
                  onClick={close}
                  aria-label="Close image"
                >
                  ×
                </button>
              </div>
              <div className="v2-lightbox-nav">
                <button type="button" className="v2-arrow v2-press" onClick={() => go(-1)} aria-label="Previous image">
                  ‹
                </button>
                <span className="v2-lightbox-count">
                  {openIndex + 1} / {total}
                </span>
                <button type="button" className="v2-arrow v2-press" onClick={() => go(1)} aria-label="Next image">
                  ›
                </button>
              </div>
              <figcaption id="ksm-lightbox-caption" className="v2-lightbox-caption" aria-live="polite">
                <strong>{open.title}</strong>
                <span>
                  {open.album} · {open.caption}
                </span>
              </figcaption>
            </figure>
          </div>
        </>,
          document.body,
        )
        : null}
    </>
  );
}
