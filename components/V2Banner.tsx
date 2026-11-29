import type { ReactNode } from "react";

/**
 * Wide banner: a soft blurred copy of the art behind a sharp copy that fades
 * into it, with a centered translucent title box. No text is baked into images.
 */
export function V2Banner({
  src,
  title,
  kicker,
  subtitle,
  size = "hero",
  href,
  as: Tag = "h2",
  children,
}: {
  src: string;
  title: string;
  kicker?: string;
  subtitle?: string;
  size?: "hero" | "card" | "wide";
  href?: string;
  as?: "h1" | "h2" | "h3";
  children?: ReactNode;
}) {
  const body = (
    <>
      <img className="v2-banner-blur" src={src} alt="" aria-hidden="true" />
      <img className="v2-banner-img" src={src} alt="" loading={size === "hero" ? "eager" : "lazy"} />
      <span className="v2-banner-box">
        {kicker ? <span className="v2-kicker">{kicker}</span> : null}
        <Tag className="v2-banner-title">{title}</Tag>
        {subtitle ? <span className="v2-banner-sub">{subtitle}</span> : null}
        {children}
      </span>
    </>
  );
  const className = `v2-banner v2-banner--${size} v2-press`;
  return href ? (
    <a className={className} href={href}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}
