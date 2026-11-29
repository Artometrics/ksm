import { useEffect, useState } from "react";
import Head from "expo-router/head";
import { galleryItems, type GalleryItem } from "@/data/gallery";

export default function GalleryScreen() {
  const [open, setOpen] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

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
                onClick={() => setOpen(item)}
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
      {open ? (
        <>
          <button
            type="button"
            className="ksm-lightbox-back"
            aria-label="Close image"
            onClick={() => setOpen(null)}
          />
          <div
            className="ksm-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
          >
            <img src={open.src} alt={open.title} />
            <p className="ksm-card-title">{open.title}</p>
            <button
              type="button"
              className="ksm-pixel-btn"
              onClick={() => setOpen(null)}
            >
              Close
            </button>
          </div>
        </>
      ) : null}
    </>
  );
}
