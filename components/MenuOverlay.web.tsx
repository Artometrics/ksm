import { useEffect, useState } from "react";
import { usePathname } from "expo-router";
import { useChrome } from "@/lib/chrome";
import { NavHub } from "@/components/NavHub";

export function MenuOverlay() {
  const { menuOpen, setMenuOpen } = useChrome();
  const pathname = usePathname();
  const [focusSearch, setFocusSearch] = useState(false);

  useEffect(() => {
    const open = () => {
      setFocusSearch(true);
      setMenuOpen(true);
    };
    window.addEventListener("ksm-open-search", open);
    return () => window.removeEventListener("ksm-open-search", open);
  }, [setMenuOpen]);

  useEffect(() => {
    if (!menuOpen) setFocusSearch(false);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen, setMenuOpen]);

  if (!menuOpen) return null;

  return (
    <div className="ksm-menu v3-menu-overlay" role="dialog" aria-modal="true" aria-label="Menu and search">
      <button
        type="button"
        className="ksm-menu-backdrop"
        aria-label="Close menu"
        onClick={() => setMenuOpen(false)}
      />
      <div className="v3-menu-sheet">
        <NavHub onClose={() => setMenuOpen(false)} autoFocus={focusSearch} />
      </div>
    </div>
  );
}
