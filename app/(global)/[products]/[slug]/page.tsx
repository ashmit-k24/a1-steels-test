// app/products/[slug]/page.tsx
import ProductListing from "@/components/Pages/ProductListing";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  return (
    <>
      <ProductListing slug={slug} />
    </>
  );
}
