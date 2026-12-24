/** Give each h2 a stable id and the first video id="first-video", so dials and "Watch" can jump straight there. */
export function slugify(text: string) {
  return text
    .replace(/<[^>]+>/g, "")
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function withAnchors(html: string) {
  let out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => `<h2 id="${slugify(inner)}">${inner}</h2>`);
  let first = true;
  out = out.replace(/<video\b/g, (m) => {
    if (!first) return m;
    first = false;
    return '<video id="first-video"';
  });
  return out;
}

const shortUrl = (url: string) =>
  url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "")
    .replace(/^(drive\.google\.com)\/.*$/, "$1")
    .replace(/^(docs\.google\.com)\/.*$/, "$1");

const kindOf = (url: string) => {
  if (/drive\.google|docs\.google/.test(url)) return "Drive";
  if (/github\.com/.test(url)) return "GitHub";
  if (/youtube|youtu\.be/.test(url)) return "Video";
  if (/\.(pdf|zip|mp4|mp3|png|jpg)$/i.test(url)) return "File";
  if (/^\//.test(url)) return "Page";
  return "Site";
};

/**
 * Clean prose for reading: link lists become a tile grid, raw-URL link text becomes
 * a short host, bare URLs in captions shrink, and commit hashes turn into small meta.
 */
export function prepareBody(html: string) {
  let out = withAnchors(html);
  out = out.replace(/<ul>\s*((?:<li>[\s\S]*?<\/li>\s*)+)<\/ul>/g, (whole, items: string) => {
    const lis = items.match(/<li>[\s\S]*?<\/li>/g) ?? [];
    const tiles: string[] = [];
    for (const li of lis) {
      const m = li.match(/^<li>\s*([^<]*?)\s*:?\s*<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>\s*\.?\s*<\/li>$/);
      if (!m) return whole;
      const [, rawLabel, href, text] = m;
      const label = rawLabel.replace(/:\s*$/, "").trim() || text.replace(/<[^>]+>/g, "");
      const value = /^https?:/.test(text) ? shortUrl(text) : text.replace(/<[^>]+>/g, "");
      const ext = /^https?:/.test(href);
      tiles.push(
        `<a class="v3-linktile" href="${href}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>` +
          `<span class="v3-linktile-k">${kindOf(href)}</span>` +
          `<span class="v3-linktile-t">${label}</span>` +
          `<span class="v3-linktile-v">${value === label ? shortUrl(href) : value}</span></a>`,
      );
    }
    return `<div class="v3-linkgrid">${tiles.join("")}</div>`;
  });
  out = out.replace(/(<a [^>]*>)(https?:\/\/[^<]+)(<\/a>)/g, (_m, a: string, url: string, end: string) => `${a}${shortUrl(url)}${end}`);
  // Stay inside the caption. A match that runs past </figcaption> rewrites the next
  // video source and turns an absolute GitHub release URL into a relative path.
  out = out.replace(/<figcaption\b[^>]*>[\s\S]*?<\/figcaption>/g, (caption) =>
    caption.replace(/https?:\/\/[^\s<,]+/g, shortUrl),
  );
  out = out.replace(/<code>([0-9a-f]{7,40})<\/code>/g, '<code class="v3-hash">$1</code>');
  return out;
}
