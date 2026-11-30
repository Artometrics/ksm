import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/theme";

type Sky = { stop: () => void; setDark: (v: boolean) => void };
declare global {
  interface Window {
    KSMSky?: { mount: (c: HTMLCanvasElement, o: Record<string, unknown>) => Sky | null };
  }
}

/**
 * Slow WebGL cloud field behind every page. A static poster shows first and stays
 * for reduced motion, data saver, low-memory devices, or no WebGL. The canvas renders
 * near device resolution (pixel ratio capped at 2 on phones, 1.5 on desktop), ~24fps,
 * and pauses when the tab is hidden.
 */
export function CloudSky() {
  const { mode } = useTheme();
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const sky = useRef<Sky | null>(null);
  const dark = mode === "dark";

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const lowPower = Boolean(nav.connection?.saveData) || (nav.deviceMemory ?? 8) < 3;
    if (reduce || lowPower) return;
    let cancelled = false;
    const start = () => {
      if (cancelled || !window.KSMSky) return;
      try {
        const small = window.innerWidth < 700;
        sky.current = window.KSMSky.mount(c, {
          dark: document.documentElement.dataset.theme === "dark",
          scale: small ? Math.min(window.devicePixelRatio || 1, 2) * 0.7 : Math.min(window.devicePixelRatio || 1, 1.5) * 0.85,
          loopSeconds: 240,
        });
        if (sky.current) c.dataset.live = "1";
      } catch {
        sky.current = null;
      }
    };
    if (window.KSMSky) start();
    else {
      const s = document.createElement("script");
      s.src = "/sky/clouds.js?v=4";
      s.async = true;
      s.onload = start;
      document.head.appendChild(s);
    }
    return () => {
      cancelled = true;
      sky.current?.stop();
      sky.current = null;
    };
  }, []);

  useEffect(() => {
    sky.current?.setDark(dark);
  }, [dark]);

  return (
    <div className="v3-sky" aria-hidden="true">
      <img className="v3-sky-poster v3-sky-poster--light" src="/sky/poster-light.jpg" alt="" />
      <img className="v3-sky-poster v3-sky-poster--dark" src="/sky/poster-dark.jpg" alt="" />
      <canvas ref={canvas} className="v3-sky-canvas" />
      <div className="v3-sky-veil" />
    </div>
  );
}
