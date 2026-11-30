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
