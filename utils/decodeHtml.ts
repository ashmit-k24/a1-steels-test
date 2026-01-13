export function decodeHtml(str: string): string {
  if (!str) return str;
  return str.replace(/&amp;/g, "&");
}
