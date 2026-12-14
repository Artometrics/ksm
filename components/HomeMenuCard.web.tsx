import { HomeMenuCardPattern } from "@/components/HomeMenuCardPattern.web";
import type { MenuCardVariant } from "@/lib/menuCardVariants";
import { nfpTileMarkSrc } from "@/lib/nfpTileMarks";

type Props = {
  href: string;
  label: string;
  variant: MenuCardVariant;
  fullWidth?: boolean;
  nav?: boolean;
  peekSrc?: string;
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

function MenuLabel({ label, variant, nav }: { label: string; variant: MenuCardVariant; nav?: boolean }) {
  if (variant === "artometrics" && !nav) {
    return (
      <span
        className={`ksm-nfp-menu-card__label ksm-nfp-menu-card__label--split ${menuLabelFitClass(label)}`}
      >
        <span>Arto</span>
        <span>metrics</span>
      </span>
    );
  }
  return <span className={`ksm-nfp-menu-card__label ${menuLabelFitClass(label)}`}>{label}</span>;
}

export function HomeMenuCard({
  href,
  label,
  variant,
  fullWidth,
  nav,
  peekSrc,
  onNavigate,
  external,
}: Props) {
  const classes = [
    "ksm-nfp-menu-card",
    "ksm-nfp-menu-card--folder",
    `ksm-nfp-menu-card--${variant}`,
    fullWidth ? "ksm-nfp-menu-card--full" : "",
    nav ? "ksm-nfp-menu-card--nav" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const labelEl = (
    <span className="ksm-nfp-menu-card__plaque">
      {variant === "rainfall" && !nav ? (
        <img
          className="ksm-nfp-menu-card__glyph"
          src={nfpTileMarkSrc("rainfall")}
          alt=""
          width={48}
          height={42}
        />
      ) : null}
      <MenuLabel label={label} variant={variant} nav={nav} />
    </span>
  );

  return (
    <a
      className={classes}
      href={href}
      onClick={onNavigate}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="ksm-nfp-menu-card__shell">
        <span className="ksm-nfp-menu-card__tab" aria-hidden />
        <span className="ksm-nfp-menu-card__body">
          <span className="ksm-nfp-menu-card__back" aria-hidden />
          <span className="ksm-nfp-menu-card__peek" aria-hidden>
            {peekSrc ? (
              <img src={peekSrc} alt="" loading="lazy" decoding="async" />
            ) : (
              <span className="ksm-nfp-menu-card__peek-pattern">
                <HomeMenuCardPattern variant={variant} />
              </span>
            )}
            <span className="ksm-nfp-menu-card__peek-glitch" />
          </span>
          <span className="ksm-nfp-menu-card__front">
            <span className="ksm-nfp-menu-card__pattern" aria-hidden>
              <HomeMenuCardPattern variant={variant} />
            </span>
            <span className="ksm-nfp-menu-card__glitch-lines" aria-hidden />
            <span className="ksm-nfp-menu-card__shine" aria-hidden />
            {labelEl}
          </span>
        </span>
      </span>
    </a>
  );
}