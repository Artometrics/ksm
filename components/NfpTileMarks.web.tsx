import { NFP_CARDINAL_C, NFP_PANTHEON_P } from "@/lib/nfpTileMarkPaths";

type MarkProps = {
  className?: string;
};

/** UnifrakturMaguntia “C” as inline SVG (no webfont dependency on the tile). */
export function NfpCardinalMark({ className }: MarkProps) {
  const [x, y, w, h] = NFP_CARDINAL_C.viewBox;
  return (
    <span className={className} aria-hidden>
      <svg viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio="xMidYMid meet" focusable="false">
        <path fill="currentColor" d={NFP_CARDINAL_C.d} />
      </svg>
    </span>
  );
}

/** Cinzel 700 “P” as inline SVG (no webfont dependency on the tile). */
export function NfpPantheonMark({ className }: MarkProps) {
  const [x, y, w, h] = NFP_PANTHEON_P.viewBox;
  return (
    <svg
      className={className}
      viewBox={`${x} ${y} ${w} ${h}`}
      aria-hidden
      focusable="false"
    >
      <path fill="currentColor" d={NFP_PANTHEON_P.d} />
    </svg>
  );
}

export function NfpTileMark({
  mark,
  className,
}: {
  mark: "cardinal" | "pantheon";
  className?: string;
}) {
  if (mark === "cardinal") return <NfpCardinalMark className={className} />;
  return <NfpPantheonMark className={className} />;
}