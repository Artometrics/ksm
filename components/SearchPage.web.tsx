import { NavHub } from "@/components/NavHub";

/** /search is the same hub as the menu overlay, as its own page. */
export function SearchPage() {
  return (
    <div className="v3-page">
      <NavHub
        autoFocus={typeof window !== "undefined" && window.innerWidth >= 700}
        onClose={() => {
          if (window.history.length > 1) window.history.back();
          else window.location.href = "/";
        }}
      />
    </div>
  );
}
