import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/theme";
import { BACKGROUNDS, useBackground, type Background } from "@/lib/background";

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
function quiet(): boolean {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return reduce || Boolean(nav.connection?.saveData) || (nav.deviceMemory ?? 8) < 3;
}

/**
 * The background chosen in the theme picker: the WebGL clouds by default, or one looping
 * video. Video backgrounds show their poster first, load the clip only after the page is
 * idle, pick the portrait or landscape cut from the screen shape, stay on the poster for
 * reduced motion or data saver, and pause when the tab is hidden.
 */
export function CloudSky() {
  const id = useBackground();
  const bg = BACKGROUNDS.find((b) => b.id === id);
  if (bg?.video) return <VideoSky key={bg.id} bg={bg} />;
  return <Clouds />;
}

function VideoSky({ bg }: { bg: Background }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const files = bg.video!;
  const portrait = typeof window !== "undefined" && window.innerHeight > window.innerWidth;
  useEffect(() => {
    const el = ref.current;
    if (!el || quiet()) return;
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      el.src = window.innerHeight > window.innerWidth ? files.portrait : files.landscape;
      el.play().catch(() => {});
    };
    const idle = (window as Window & { requestIdleCallback?: (f: () => void, o?: object) => number }).requestIdleCallback;
    const t = idle ? idle(load, { timeout: 1500 }) : window.setTimeout(load, 600);
    const vis = () => (document.hidden ? el.pause() : el.play().catch(() => {}));
    document.addEventListener("visibilitychange", vis);
    return () => {
      done = true;
      if (!idle) window.clearTimeout(t as number);
      document.removeEventListener("visibilitychange", vis);
      el.removeAttribute("src");
      el.load();
    };
  }, [files]);
  return (
    <div className="v3-sky v3-sky--video" aria-hidden="true">
      <video
        ref={ref}
        className="v3-sky-video"
        poster={portrait ? files.posterPortrait : files.posterLandscape}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        onPlaying={(e) => (e.currentTarget.dataset.live = "1")}
      />
      <div className="v3-sky-veil" />
    </div>
  );
}

function Clouds() {
  const { mode } = useTheme();
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const sky = useRef<Sky | null>(null);
  const dark = mode === "dark";

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    if (quiet()) return;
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
