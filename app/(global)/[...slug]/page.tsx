// app/[...slug]/page.tsx

import ProductListing from "@/components/Pages/ProductListing";

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

type PageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;

  /**
   * Examples:
   * /electronics              -> ["electronics"]
   * /electronics/iphone-15    -> ["electronics", "iphone-15"]
   */

  // Decide what "slug" means for ProductListing
  const finalSlug = slug.at(-1); // always take last segment

  if (!finalSlug) {
    return null; // or notFound()
  }

  return <ProductListing slug={finalSlug} />;
}
