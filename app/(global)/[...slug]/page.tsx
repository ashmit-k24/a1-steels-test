import ProductListing from "@/components/Pages/ProductListing";
import { getDetailPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import {
  fetchProductsByCategory,
  getHiddenCategorySlugsFromNavbar,
  type ProductsByCategoryResponse,
} from "@/providers/useProductsByCategory";
import { fetchProductsSlug } from "@/providers/useProductsByCategorySlug";
import {
  fetchPage,
  normalizePageData,
  pageQueryKey,
} from "@/providers/slugDataFetching";
import type { ProductDetailsData } from "@/types/product";
import type { PageRecord } from "@/types/page";

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

type PageProps = {
  params: Promise<{
    slug: string[];
  }>;
};
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const finalSlug = slug.at(-1);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}/${slug.at(-2)}`.replace(/\/$/, "");

  const data = await getDetailPageData("products", finalSlug || "");

  return getMetaTags(data || {}, BASE_URL, true);
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const productSlug = slug.at(-1) || "";

  const queryClient = new QueryClient();

  // 1. Prefetch Navbar and get hidden categories
  const navbarPayload = await fetchPage("navbar");
  const navbarData = normalizePageData(navbarPayload) as {
    acf?: {
      navbar_section?: {
        hidden_category?: Array<{ category_slug?: string }>;
      };
    };
  } | null;

  queryClient.setQueryData(pageQueryKey("navbar"), navbarData);
  queryClient.setQueryData(["navbarData"], navbarData);

  const hiddenCategorySlugs = getHiddenCategorySlugsFromNavbar(navbarData);

  // 2. Prefetch Products by Category (depends on hiddenCategorySlugs)
  await queryClient.prefetchQuery({
    queryKey: ["products-by-category", hiddenCategorySlugs],
    queryFn: () => fetchProductsByCategory(hiddenCategorySlugs),
  });

  // 3. Prefetch Product Details
  await queryClient.prefetchQuery({
    queryKey: ["products", productSlug, {}],
    queryFn: () => fetchProductsSlug(productSlug),
  });

  // 4. Prefetch Footer
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("footer"),
    queryFn: () => fetchPage("footer").then(normalizePageData),
  });

  // Check if product exists (for 404)
  const products = queryClient.getQueryData<ProductDetailsData[]>([
    "products",
    productSlug,
    {},
  ]);
  const initialProductData = products?.[0] ?? null;

  const data = await getDetailPageData("products", productSlug);
  if (!data && !initialProductData) {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListing slug={slug} hiddenCategorySlugs={hiddenCategorySlugs} />
    </HydrationBoundary>
  );
}
