/**
 * Safely sanitizes HTML string for use with dangerouslySetInnerHTML
 * @param htmlString The raw HTML string to sanitize
 * @returns sanitized HTML string
 */
export function SanitizeHtml(htmlString: string = ""): string {
  if (typeof window === "undefined") {
    return htmlString;
  }

  // Lazily require dompurify only on the client
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const DOMPurify = require("isomorphic-dompurify");

  return DOMPurify.sanitize(htmlString, {
    USE_PROFILES: { html: true, svg: true },
    ADD_TAGS: ["iframe"],
    ADD_ATTR: [
      "allow",
      "allowfullscreen",
      "frameborder",
      "scrolling",
      "style",
      "src",
      "target",
    ],
  });
}
