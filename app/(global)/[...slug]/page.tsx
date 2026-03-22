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

  let initialProductData: ProductDetailsData | null = null;
  let initialProductsByCategory: ProductsByCategoryResponse | null = null;
  let hiddenCategorySlugs: string[] = [];
  let initialFooterData: PageRecord | null = null;

  try {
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
    hiddenCategorySlugs = getHiddenCategorySlugsFromNavbar(navbarData);
  } catch {
    queryClient.setQueryData(pageQueryKey("navbar"), null);
    queryClient.setQueryData(["navbarData"], null);
  }

  try {
    const products = await fetchProductsSlug(productSlug);
    initialProductData = products[0] ?? null;
    queryClient.setQueryData(["products", productSlug, {}], products);
  } catch {
    queryClient.setQueryData(["products", productSlug, {}], []);
  }

  try {
    initialProductsByCategory =
      await fetchProductsByCategory(hiddenCategorySlugs);
    queryClient.setQueryData(
      ["products-by-category", hiddenCategorySlugs],
      initialProductsByCategory,
    );
  } catch {
    queryClient.setQueryData(
      ["products-by-category", hiddenCategorySlugs],
      null,
    );
  }

  try {
    const footerPayload = await fetchPage("footer");
    initialFooterData = normalizePageData(footerPayload);
    queryClient.setQueryData(pageQueryKey("footer"), initialFooterData);
  } catch {
    queryClient.setQueryData(pageQueryKey("footer"), null);
  }

  const data = await getDetailPageData("products", productSlug);
  if (!data && !initialProductData) {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListing
        slug={slug}
        initialProductData={initialProductData}
        initialProductsByCategory={initialProductsByCategory}
        hiddenCategorySlugs={hiddenCategorySlugs}
        initialFooterData={initialFooterData}
      />
    </HydrationBoundary>
  );
}
