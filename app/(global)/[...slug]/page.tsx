import ProductListing from "@/components/Pages/ProductListing";
import { getDetailPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { Metadata } from "next";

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

  const finalSlug = slug.at(-1);
  if (!finalSlug) {
    return null; // or notFound()
  }

  return <ProductListing slug={slug} />;
}
