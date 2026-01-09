// app/[products]/[slug]/page.tsx

export const dynamic = "force-dynamic";

import ProductListing from "@/components/Pages/ProductListing";

export default function ProductPage({ params }: { params: { slug: string } }) {
  return <ProductListing slug={params.slug} />;
}
