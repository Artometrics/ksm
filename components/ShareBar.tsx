import { useState } from "react";

/** Share links open the reader's own app. Nothing is posted by the site. */
export function ShareBar({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const url = `https://kylesmcauliffe.com${path}`;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link", url);
    }
  };
  return (
    <div className="v2-share" role="group" aria-label="Share this article">
      <span className="v2-share-label">Share</span>
      <button type="button" className="v2-chip v2-press" onClick={copy}>
        {copied ? "Copied" : "Copy link"}
      </button>
      <a className="v2-chip v2-press" href={`https://x.com/intent/post?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer">
        X
      </a>
      <a className="v2-chip v2-press" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
      <a className="v2-chip v2-press" href={`mailto:?subject=${t}&body=${u}`}>
        Email
      </a>
    </div>
  );
}
