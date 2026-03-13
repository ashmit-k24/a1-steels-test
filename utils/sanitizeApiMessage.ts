/**
 * Sanitizes string data for safe output in API responses
 * Used for server-side sanitization of user input before storing/emailing
 * This prevents HTML injection and XSS attacks in server-side contexts
 * @param str The string to sanitize
 * @returns Sanitized string safe for HTML contexts
 */
export function sanitizeApiMessage(str: string): string {
  if (!str || typeof str !== "string") return "";

  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}
