import { createElement, useEffect, useRef } from "react";

export function ArticleBody({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = html;
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 60);
  }, [html]);

  return createElement("div", {
    ref,
    className: "ksm-prose",
  });
}
