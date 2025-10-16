import { useQuery } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

/**
 * Fetch a WordPress page by slug.
 * Example: /wp-json/wp/v2/pages?slug=home
 */
export const getPageBySlug = async (slug: string) => {
  if (!slug) throw new Error("Slug is required");

  const response = await frontendAxios.get("/pages?slug=home", {
    withCredentials: true,
  });

  // WordPress returns an array, so extract the first page
  if (!response.data || response.data.length === 0) {
    throw new Error(`No page found for slug: ${slug}`);
  }
  console.log(response.data, "response.data");

  return response.data;
};

/**
 * React Query hook to fetch a page by slug.
 */
export const usePageBySlug = (slug: string) =>
  useQuery({
    queryKey: ["page", slug],
    queryFn: () => getPageBySlug(slug),
    enabled: Boolean(slug), // only run when slug is available
  });
