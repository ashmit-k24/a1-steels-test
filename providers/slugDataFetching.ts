import { useQuery } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

export const getPageBySlug = async (slug: string) => {
  if (!slug) throw new Error("Slug is required");

  const res = await frontendAxios.get("/pages", {
    params: { slug, acf_format: "standard", _embed: true },
  });

  const pages = Array.isArray(res.data) ? res.data : [];
  if (pages.length === 0) throw new Error(`No page found for slug: ${slug}`);

  return pages[0];
};

/** React Query hook */
export const usePageBySlug = (slug: string) =>
  useQuery({
    queryKey: ["wpPageBySlug", slug],
    queryFn: () => getPageBySlug(slug),
    enabled: !!slug,
  });
