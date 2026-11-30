import { createElement, useEffect, useRef } from "react";
import type { ArticleLightboxItem } from "./ArticleLightbox";

export function ArticleBody({
  html,
  onOpenImage,
}: {
  html: string;
  onOpenImage?: (items: ArticleLightboxItem[], index: number) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = html;
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 60);

    const root = ref.current;
    const imgs = [...root.querySelectorAll<HTMLImageElement>("img")];
    const items: ArticleLightboxItem[] = imgs.map((img) => {
      const src = img.getAttribute("src") || img.src;
      const alt = img.getAttribute("alt") || "";
      let caption = "";
      const holder = img.closest("p, figure") || img.parentElement;
      const next = holder?.nextElementSibling;
      if (next) {
        const em = next.matches("em") ? next : next.querySelector("em");
        if (em && (next.textContent || "").trim() === (em.textContent || "").trim()) {
          caption = (em.textContent || "").trim();
        }
      }
      return { src, alt, caption: caption || alt };
    });

    const cleanups: Array<() => void> = [];
    imgs.forEach((img, index) => {
      img.classList.add("ksm-prose-zoom");
      img.setAttribute("role", "button");
      img.tabIndex = 0;
      const open = () => onOpenImage?.(items, index);
      const onClick = (event: Event) => {
        if (!onOpenImage) return;
        event.preventDefault();
        open();
      };
      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      };
      img.addEventListener("click", onClick);
      img.addEventListener("keydown", onKey);
      cleanups.push(() => {
        img.removeEventListener("click", onClick);
        img.removeEventListener("keydown", onKey);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [html, onOpenImage]);

  return createElement("div", {
    ref,
    className: "ksm-prose",
  });
}
