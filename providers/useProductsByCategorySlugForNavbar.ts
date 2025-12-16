// src/queries/useProductsByCategorySlug.ts
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

export type ProductsByCatParams = {
  page?: number;
  per_page?: number;
  order?: "asc" | "desc";
  orderby?:
    | "author"
    | "date"
    | "id"
    | "include"
    | "modified"
    | "parent"
    | "relevance"
    | "slug"
    | "title";
  status?: "publish" | "draft" | "pending" | "private" | "future";
} & Record<string, unknown>;

// Minimal shape for a product (adjust if you need more fields)
export type WPProduct = {
  id: number;
  slug: string;
  title: { rendered: string };
  "product-cat": number;
  "product-cat_names": string[];
};

export type WPProductsResponse = WPProduct[];

/** Fetcher: products filtered by product-cat slug */
export const fetchProductsByCategorySlug = async (
  slug: string,
  params: ProductsByCatParams = {},
): Promise<WPProductsResponse> => {
  const res = await frontendAxios.get<WPProductsResponse>("/products", {
    params: {
      "product-cat_slug": slug,
      per_page: 100, // ✅ WordPress default override
      _fields: "id,slug,title,product-cat,product_cat_names,featured_image",
      ...params, // allow manual override if passed
    },
  });

  return res.data;
};
/** Hook: products by category slug */
export const useProductsByCategorySlugForNavbar = (
  slug: string | undefined,
  params: ProductsByCatParams = {},
): UseQueryResult<WPProductsResponse, Error> =>
  useQuery({
    queryKey: ["products-by-category-slug", slug, params],
    queryFn: () => fetchProductsByCategorySlug(slug as string, params),
    enabled: !!slug, // don't run until slug is provided
  });
