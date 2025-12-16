/**
 * Converts a given string into a URL-friendly slug.
 *
 * @param name - The input string to convert to a slug.
 * @returns The slugified version of the input string.
 */
export function convertNameToSlug(name: string): string {
  return name
    .toLowerCase() // Convert the string to lowercase
    .trim() // Remove whitespace from both ends
    .replace(/[^a-z0-9\s-]/g, "") // Remove invalid characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-"); // Replace multiple hyphens with a single hyphen
}
//
