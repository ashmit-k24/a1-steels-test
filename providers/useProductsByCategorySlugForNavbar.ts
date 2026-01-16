import { frontendAxios } from "@/config/axios";
import { useQuery, UseQueryResult } from "@tanstack/react-query";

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

export type WPProduct = {
  id: number;
  slug: string;
  title: { rendered: string };
  "product-cat": number;
  "product-cat_names": string[];
};

export type WPProductsResponse = WPProduct[];

export const fetchProductsByCategorySlug = async (
  slug: string,
  params: ProductsByCatParams = {},
): Promise<WPProductsResponse> => {
  const res = await frontendAxios.get<WPProductsResponse>("/products", {
    params: {
      "product-cat_slug": slug,
      per_page: 100,
      _fields: "id,slug,title,product-cat,product_cat_names,featured_image",
      ...params,
    },
  });

  return res.data;
};

export const useProductsByCategorySlugForNavbar = (
  slug: string | undefined,
  params: ProductsByCatParams = {},
): UseQueryResult<WPProductsResponse, Error> =>
  useQuery({
    queryKey: ["products-by-category-slug", slug, params],
    queryFn: () => fetchProductsByCategorySlug(slug as string, params),
    enabled: !!slug,
    staleTime: 1000 * 60 * 60 * 24,
  });
