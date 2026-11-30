import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { ArticleLightboxItem } from "./ArticleLightbox";

export type { ArticleLightboxItem };

function wrapIndex(index: number, delta: number, length: number) {
  return (index + delta + length) % length;
}

/** Reuses the gallery lightbox markup and CSS. Swipe or arrow keys to move. */
export function ArticleLightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: ArticleLightboxItem[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const item = items[index];

  useEffect(() => {
    if (!item) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndex(wrapIndex(index, 1, items.length));
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndex(wrapIndex(index, -1, items.length));
        return;
      }
      if (event.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = [...root.querySelectorAll<HTMLElement>("button:not([disabled])")];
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
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [item, index, items.length, onClose, onIndex]);

  if (!item || typeof document === "undefined") return null;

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
    onIndex(wrapIndex(index, dx < 0 ? 1 : -1, items.length));
  };

  const caption = item.caption || item.alt || "";

  return createPortal(
    <>
      <button
        type="button"
        className="ksm-lightbox-back"
        aria-label="Close image"
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        className="ksm-lightbox v2-lightbox"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ksm-article-lightbox-caption"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <figure className="v2-lightbox-figure">
          <div className="v2-lightbox-frame">
            <img src={item.src} alt={item.alt || caption} />
            <button
              ref={closeRef}
              type="button"
              className="v2-lightbox-x v2-press"
              onClick={onClose}
              aria-label="Close image"
            >
              ×
            </button>
          </div>
          <div className="v2-lightbox-nav">
            <button
              type="button"
              className="v2-arrow v2-press"
              onClick={() => onIndex(wrapIndex(index, -1, items.length))}
              aria-label="Previous image"
            >
              ‹
            </button>
            <span className="v2-lightbox-count">
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              className="v2-arrow v2-press"
              onClick={() => onIndex(wrapIndex(index, 1, items.length))}
              aria-label="Next image"
            >
              ›
            </button>
          </div>
          {caption ? (
            <figcaption id="ksm-article-lightbox-caption" className="v2-lightbox-caption" aria-live="polite">
              <strong>{caption}</strong>
            </figcaption>
          ) : (
            <figcaption id="ksm-article-lightbox-caption" className="v2-lightbox-caption">
              <strong>Image</strong>
            </figcaption>
          )}
        </figure>
      </div>
    </>,
    document.body,
  );
}
