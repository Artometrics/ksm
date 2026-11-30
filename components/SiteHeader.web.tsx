import { Menu, Search } from "lucide-react-native";
import { useChrome } from "@/lib/chrome";
import { ThemeToggle } from "@/components/ThemeToggle";

/** Glass top bar: menu on the left, wordmark, search and theme on the right. */
export function SiteHeader() {
  const { setMenuOpen } = useChrome();
  return (
    <header className="ksm-topbar v3-topbar">
      <div className="v3-topbar-side">
        <button
          type="button"
          className="ksm-topbar-btn"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={20} color="currentColor" strokeWidth={1.6} />
        </button>
      </div>
      <a href="/" className="ksm-wordmark ksm-wordmark--masthead" aria-label="KSM home">
        KSM
      </a>
      <div className="v3-topbar-side v3-topbar-side--end">
        <a
          className="ksm-topbar-btn"
          href="/search"
          aria-label="Search"
          onClick={(e) => {
            e.preventDefault();
            window.dispatchEvent(new Event("ksm-open-search"));
          }}
        >
          <Search size={20} color="currentColor" strokeWidth={1.6} />
        </a>
        <ThemeToggle compact />
      </div>
    </header>
  );
}
