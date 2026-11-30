import { useEffect, useState } from "react";

export type Background = {
  id: string;
  label: string;
  /** Video backgrounds only; the WebGL clouds have no files. */
  video?: { landscape: string; portrait: string; posterLandscape: string; posterPortrait: string };
  thumb: string;
};

const v = (name: string) => ({
  landscape: `/bg/${name}-landscape.mp4`,
  portrait: `/bg/${name}-portrait.mp4`,
  posterLandscape: `/bg/${name}-landscape.jpg`,
  posterPortrait: `/bg/${name}-portrait.jpg`,
});

export const BACKGROUNDS: Background[] = [
  { id: "clouds", label: "Pink sky", thumb: "/bg/clouds-thumb.jpg" },
  { id: "daysky", label: "Blue sky", video: v("daysky"), thumb: "/bg/daysky-thumb.jpg" },
  { id: "seasunset", label: "Sea sunset", video: v("seasunset"), thumb: "/bg/seasunset-thumb.jpg" },
  { id: "aurora", label: "Aurora", video: v("aurora"), thumb: "/bg/aurora-thumb.jpg" },
  { id: "lakenight", label: "Night lake", video: v("lakenight"), thumb: "/bg/lakenight-thumb.jpg" },
  { id: "stars", label: "Stars", video: v("stars"), thumb: "/bg/stars-thumb.jpg" },
];

export const DEFAULT_BG = "clouds";
const KEY = "ksm-bg";
const EVENT = "ksm-bg-change";

function read(): string {
  try {
    const id = window.localStorage.getItem(KEY);
    if (id && BACKGROUNDS.some((b) => b.id === id)) return id;
  } catch {}
  return DEFAULT_BG;
}

export function setBackground(id: string) {
  try {
    window.localStorage.setItem(KEY, id);
  } catch {}
  document.documentElement.dataset.bg = id;
  window.dispatchEvent(new Event(EVENT));
}

/** The chosen background id, kept in localStorage and shared across components. */
export function useBackground(): string {
  const [id, setId] = useState(DEFAULT_BG);
  useEffect(() => {
    const sync = () => setId(read());
    sync();
    document.documentElement.dataset.bg = read();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return id;
}
