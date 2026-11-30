import { ArrowLeft, Menu, Search } from "lucide-react-native";
import { usePathname } from "expo-router";
import { useChrome } from "@/lib/chrome";
import { ThemeToggle } from "@/components/ThemeToggle";
import { parentOf } from "@/lib/nav";

/** Glass top bar: back (to the parent category) or menu on the left, wordmark, search and theme on the right. */
export function SiteHeader() {
  const { setMenuOpen } = useChrome();
  const pathname = usePathname();
  const parent = parentOf(pathname);
  return (
    <header className="ksm-topbar v3-topbar">
      <div className="v3-topbar-side">
        {parent ? (
          <a className="ksm-topbar-btn" href={parent.href} aria-label={`Back to ${parent.label}`}>
            <ArrowLeft size={20} color="currentColor" strokeWidth={1.6} />
          </a>
        ) : null}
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
        <a className="ksm-topbar-btn" href="/search" aria-label="Search">
          <Search size={20} color="currentColor" strokeWidth={1.6} />
        </a>
        <ThemeToggle compact />
      </div>
    </header>
  );
}
