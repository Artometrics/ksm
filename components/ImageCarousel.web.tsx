export type Slide = { src: string; alt: string; caption?: string };

export function ImageCarousel({
  slides,
  label = "Photographs",
  onSelect,
}: {
  slides: Slide[];
  label?: string;
  onSelect?: (index: number) => void;
}) {
  if (!slides.length) return null;
  return (
    <div className="ksm-carousel" aria-label={label}>
      <div className="ksm-carousel-track">
        {slides.map((slide, index) => (
          <figure key={slide.src} className="ksm-carousel-slide">
            {onSelect ? (
              <button
                type="button"
                className="ksm-carousel-open"
                onClick={() => onSelect(index)}
                aria-label={`Enlarge ${slide.caption || slide.alt || "photograph"}`}
              >
                <img src={slide.src} alt={slide.alt} />
              </button>
            ) : (
              <img src={slide.src} alt={slide.alt} />
            )}
            {slide.caption ? <figcaption>{slide.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
    </div>
  );
}
