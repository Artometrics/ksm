/** Wrap only the first letter of the opening paragraph for a newspaper drop cap. */
export function newspaperBodyHtml(html: string): string {
  return html.replace(
    /^(\s*)<p>(\s*)([A-Za-z])/i,
  (_, lead, space, letter) =>
      `${lead}<p class="ksm-nfp-lede">${space}<span class="ksm-nfp-dropcap" aria-hidden="true">${letter}</span>`,
  );
}