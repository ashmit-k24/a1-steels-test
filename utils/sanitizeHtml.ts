import DOMPurify from "dompurify";

/**
 * Safely sanitizes HTML string for use with dangerouslySetInnerHTML
 * @param htmlString The raw HTML string to sanitize
 * @returns sanitized HTML string
 */
export function SanitizeHtml(htmlString: string = ""): string {
  // Ensure DOMPurify works in both client and server environments
  if (typeof window === "undefined") {
    return htmlString; // Return raw HTML on the server
  }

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
