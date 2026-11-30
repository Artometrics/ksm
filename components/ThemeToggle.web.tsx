import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Moon, Sun, X } from "lucide-react-native";
import { useTheme } from "@/lib/theme";
import { BACKGROUNDS, setBackground, useBackground } from "@/lib/background";

const HOLD_MS = 480;

/**
 * Tap switches light and dark. Press and hold (or right-click, or Shift+Enter) opens the
 * background picker: the WebGL clouds or one of the looping video skies.
 */
export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { mode, toggle } = useTheme();
  const dark = mode === "dark";
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);
  const held = useRef(false);

  const clear = () => {
    if (timer.current != null) window.clearTimeout(timer.current);
    timer.current = null;
  };
  const startHold = () => {
    held.current = false;
    clear();
    timer.current = window.setTimeout(() => {
      held.current = true;
      navigator.vibrate?.(12);
      setOpen(true);
    }, HOLD_MS);
  };

  return (
    <>
      <button
        type="button"
        className={compact ? "ksm-theme-toggle ksm-theme-toggle--compact" : "ksm-theme-toggle"}
        onPointerDown={startHold}
        onPointerUp={clear}
        onPointerLeave={clear}
        onPointerCancel={clear}
        onContextMenu={(e) => {
          e.preventDefault();
          clear();
          held.current = true;
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.shiftKey) {
            e.preventDefault();
            held.current = true;
            setOpen(true);
          }
        }}
        onClick={(e) => {
          if (held.current) {
            e.preventDefault();
            held.current = false;
            return;
          }
          toggle();
        }}
        aria-label={dark ? "Switch to light mode. Press and hold for backgrounds" : "Switch to dark mode. Press and hold for backgrounds"}
        aria-haspopup="dialog"
        title={dark ? "Light mode (hold for backgrounds)" : "Dark mode (hold for backgrounds)"}
      >
        {dark ? <Sun size={18} color="currentColor" strokeWidth={1.75} /> : <Moon size={18} color="currentColor" strokeWidth={1.75} />}
      </button>
      {open ? <BackgroundPicker onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function BackgroundPicker({ onClose }: { onClose: () => void }) {
  const current = useBackground();
  const first = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    first.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);
  return createPortal(
    <div className="v3-bgpick" role="dialog" aria-modal="true" aria-label="Choose a background">
      <button type="button" className="v3-bgpick-backdrop" aria-label="Close" onClick={onClose} />
      <div className="v3-bgpick-sheet">
        <div className="v3-bgpick-head">
          <h2 className="v3-bgpick-title">Background</h2>
          <button type="button" className="v3-bgpick-close" onClick={onClose} aria-label="Close">
            <X size={18} color="currentColor" strokeWidth={1.75} />
          </button>
        </div>
        <ul className="v3-bgpick-grid">
          {BACKGROUNDS.map((b, i) => {
            const on = b.id === current;
            return (
              <li key={b.id}>
                <button
                  ref={i === 0 ? first : undefined}
                  type="button"
                  className={on ? "v3-bgpick-opt is-on" : "v3-bgpick-opt"}
                  aria-pressed={on}
                  onClick={() => setBackground(b.id)}
                >
                  <img src={b.thumb} alt="" loading="lazy" />
                  <span className="v3-bgpick-label">
                    {on ? <Check size={14} color="currentColor" strokeWidth={2.2} /> : null}
                    {b.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="v3-bgpick-note">Tap the moon or sun to switch light and dark. Videos stay still with reduced motion or data saver.</p>
      </div>
    </div>,
    document.body,
  );
}
