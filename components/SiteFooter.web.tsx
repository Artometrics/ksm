import { isHiddenPath } from "@/lib/visibility";

/** Grouped link columns: 2 columns on phones, 4 on desktop. No badges, no addresses. */
const GROUPS: { title: string; links: [string, string][] }[] = [
  { title: "Read", links: [["/blog", "Journal"], ["/lab", "Lab reports"], ["/library?type=update", "Weekend updates"], ["/library", "Library"]] },
  { title: "Work", links: [["/projects", "Projects"], ["/projects/cardinal", "Cardinal"], ["/projects/artometrics", "Artometrics"], ["/gallery", "Gallery"], ["/moodboard", "Moodboard"]] },
  { title: "About", links: [["/about", "About Kyle"], ["/cv", "CV"], ["/search", "Search"], ["/rss.xml", "RSS"]] },
  { title: "Connect", links: [["https://artometrics.com", "Artometrics.com"], ["https://www.youtube.com/@artometrics", "YouTube"], ["https://www.linkedin.com/in/kylesmcauliffe", "LinkedIn"], ["https://unitedmasters.com/a/kylesmcauliffe", "AI music"]] },
];

export function SiteFooter() {
  return (
    <footer className="ksm-footer v3-footer">
      <div className="v3-footer-grid">
        {GROUPS.map((group) => (
          <nav key={group.title} className="v3-footer-col" aria-label={group.title}>
            <h2 className="v3-footer-h">{group.title}</h2>
            <ul>
              {group.links
                .filter(([href]) => /^https?:/.test(href) || !isHiddenPath(href.split("?")[0]))
                .map(([href, label]) => (
                  <li key={href}>
                    <a href={href} {...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {label}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="v3-footer-fine">© {new Date().getFullYear()} Kyle McAuliffe</p>
    </footer>
  );
}
