// This URL is stable: it answers with a 302 redirect to a signed mp3 that
// expires within minutes. So we store THIS URL and never the signed one.
export function audioUrl(assetId: string) {
  return `https://binary-lookup.churchofjesuschrist.org/v1/assets/${assetId}/64000/default.mp3`;
}
