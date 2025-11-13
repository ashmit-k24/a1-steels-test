import { useQuery } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

export const getPageBySlug = async (slug: unknown) => {
  if (!slug) throw new Error("Slug is required");

  try {
    const res = await frontendAxios.get("/pages", {
      params: { slug },
    });

    const pages = res.data ? res.data : [];
    if (pages.length === 0) {
      throw new Error(`No page found for slug: ${slug}`);
    }

    return pages[0];
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Error fetching page:", err.message);
    } else {
      console.error("Error fetching page:", err);
    }
    throw new Error("Failed to fetch page data. Please try again later.");
  }
};

/** React Query hook */
export const usePageBySlug = (slug: unknown) =>
  useQuery({
    queryKey: ["wpPageBySlug", slug],
    queryFn: () => getPageBySlug(slug),
    enabled: !!slug,
  });
