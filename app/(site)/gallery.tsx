import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Head from "expo-router/head";
import { galleryItems, type GalleryItem } from "@/data/gallery";

function wrapIndex(index: number, delta: number, length: number) {
  return (index + delta + length) % length;
}

export default function GalleryScreen() {
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const openRef = useRef<GalleryItem | null>(null);
  const wasOpen = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  openRef.current = open;

  const openIndex = open
    ? galleryItems.findIndex((item) => item.id === open.id)
    : -1;
  const total = galleryItems.length;

  const go = (delta: number) => {
    const current = openRef.current;
    if (!current) return;
    const index = galleryItems.findIndex((item) => item.id === current.id);
    if (index < 0) return;
    setOpen(galleryItems[wrapIndex(index, delta, galleryItems.length)]);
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
  }, [open]);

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
        <title>Art · Kyle McAuliffe</title>
        <meta
          name="description"
          content="Pictures on file — brand, editorial, and identity stills."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="ksm-page-sheet ksm-has-tickets">
        <header className="ksm-journal-head">
          <h1 className="ksm-headline ksm-sheet-title">Art</h1>
          <p className="ksm-lede">Pictures on file.</p>
        </header>
        <div className="ksm-ticket-grid ksm-ticket-grid--3">
          {galleryItems.map((item) => (
            <figure key={item.id} className="ksm-ticket">
              <button
                type="button"
                className="ksm-gallery-open"
                onClick={(event) => {
                  restoreRef.current = event.currentTarget;
                  setOpen(item);
                }}
                aria-label={`Open ${item.title}`}
              >
                <span className="ksm-ticket-plate">
                  <img src={item.src} alt={item.title} />
                </span>
              </button>
              <figcaption className="ksm-ticket-body">
                <span className="ksm-card-title">{item.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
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
            className="ksm-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ksm-lightbox-caption"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="ksm-lightbox-frame">
              <img src={open.src} alt={open.title} />
            </div>
            <div className="ksm-lightbox-bar">
              <button
                type="button"
                className="ksm-lightbox-btn"
                onClick={() => go(-1)}
                aria-label="Previous image"
              >
                Prev
              </button>
              <p id="ksm-lightbox-caption" className="ksm-lightbox-caption" aria-live="polite">
                {open.title} · {openIndex + 1} of {total}
              </p>
              <div className="ksm-lightbox-actions">
                <button
                  type="button"
                  className="ksm-lightbox-btn"
                  onClick={() => go(1)}
                  aria-label="Next image"
                >
                  Next
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  className="ksm-lightbox-btn ksm-lightbox-btn--close"
                  onClick={close}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </>,
          document.body,
        )
        : null}
    </>
  );
}
