import { HomeMenuCardPattern } from "@/components/HomeMenuCardPattern.web";
import type { MenuCardVariant } from "@/lib/menuCardVariants";
import { nfpTileMarkSrc } from "@/lib/nfpTileMarks";

type Props = {
  href: string;
  label: string;
  variant: MenuCardVariant;
  fullWidth?: boolean;
  nav?: boolean;
  onNavigate?: () => void;
  external?: boolean;
};

/** Mobile portrait cards: scale type by label length so nothing clips the plaque. */
function menuLabelFitClass(label: string): string {
  const n = label.replace(/\s+/g, "").length;
  if (n <= 4) return "ksm-nfp-menu-card__label--fit-short";
  if (n <= 7) return "ksm-nfp-menu-card__label--fit-mid";
  if (n <= 10) return "ksm-nfp-menu-card__label--fit-long";
  return "ksm-nfp-menu-card__label--fit-xlong";
}

export function HomeMenuCard({
  href,
  label,
  variant,
  fullWidth,
  nav,
  onNavigate,
  external,
}: Props) {
  const classes = [
    "ksm-nfp-menu-card",
    `ksm-nfp-menu-card--${variant}`,
    fullWidth ? "ksm-nfp-menu-card--full" : "",
    nav ? "ksm-nfp-menu-card--nav" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={classes}
      href={href}
      onClick={onNavigate}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="ksm-nfp-menu-card__pattern" aria-hidden>
        <HomeMenuCardPattern variant={variant} />
      </span>
      <span className="ksm-nfp-menu-card__inset" aria-hidden />
      <span className="ksm-nfp-menu-card__plaque">
        {variant === "rainfall" ? (
          <img
            className="ksm-nfp-menu-card__glyph"
            src={nfpTileMarkSrc("rainfall")}
            alt=""
            width={48}
            height={42}
          />
        ) : null}
        {variant === "artometrics" ? (
          <span
            className={`ksm-nfp-menu-card__label ksm-nfp-menu-card__label--split ${menuLabelFitClass(label)}`}
          >
            <span>Arto</span>
            <span>metrics</span>
          </span>
        ) : (
          <span className={`ksm-nfp-menu-card__label ${menuLabelFitClass(label)}`}>{label}</span>
        )}
      </span>
    </a>
  );
}