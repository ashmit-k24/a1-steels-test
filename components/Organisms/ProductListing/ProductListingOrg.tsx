"use client";

import React, { useMemo, useState, useEffect, useRef } from "react";
import FilterProducts from "@/components/Molecules/ProductListing/FilterProducts";
import ProductListingCardsSection from "@/components/Molecules/ProductListing/ProductListingCardsSection";
import { useProductsSlug } from "@/providers/useProductsByCategorySlug";
import Breadcrumb from "@/components/Molecules/ProductListing/BreadCrumb";

type ProductCardRow = {
  brand?: string;
  grade?: string;
  dimensions?: { thickness?: string };
};
type Product = {
  id: number;
  acf?: { product_cards?: ProductCardRow[] };
  title?: { rendered?: string };
};

type Filters = {
  brand: string[];
  grade: string[];
  thickness: string[];
};

const SKELETON_MS = 300;

const ProductListingOrg = ({ params }: { params: string }) => {
  const { data: productsCardData, isLoading } = useProductsSlug(params);

  const [filters, setFilters] = useState<Filters>({
    brand: [],
    grade: [],
    thickness: [],
  });

  const [filterUiLoading, setFilterUiLoading] = useState(false);

  const hasLoadedOnce = useRef(false);

  useEffect(() => {
    // Don’t trigger filter loading until the main data has loaded once
    if (isLoading) return;
    if (!productsCardData) return;

    if (!hasLoadedOnce.current) {
      hasLoadedOnce.current = true;
      return;
    }

    // Trigger 300 ms skeleton only on actual filter changes
    setFilterUiLoading(true);
    const t = setTimeout(() => setFilterUiLoading(false), SKELETON_MS);
    return () => clearTimeout(t);
  }, [filters, isLoading, productsCardData]);

  // filtering logic
  const matchesRow = (row: ProductCardRow, f: Filters) => {
    if (f.brand.length) {
      const rb = (row.brand ?? "").toLowerCase().trim();
      if (!f.brand.map((b) => b.toLowerCase().trim()).includes(rb))
        return false;
    }
    if (f.grade.length) {
      const rg = (row.grade ?? "").trim();
      if (!f.grade.includes(rg)) return false;
    }
    if (f.thickness.length) {
      const rt = (row.dimensions?.thickness ?? "").trim();
      if (!f.thickness.includes(rt)) return false;
    }
    return true;
  };

  const filteredData: Product[] = useMemo(() => {
    const src = Array.isArray(productsCardData)
      ? (productsCardData as Product[])
      : [];
    if (
      !filters.brand.length &&
      !filters.grade.length &&
      !filters.thickness.length
    )
      return src;
    return src
      .map((p) => {
        const kept = (p.acf?.product_cards ?? []).filter((r) =>
          matchesRow(r, filters),
        );
        return kept.length
          ? { ...p, acf: { ...(p.acf || {}), product_cards: kept } }
          : null;
      })
      .filter(Boolean) as Product[];
  }, [productsCardData, filters]);

  const showLoading = isLoading || filterUiLoading;

  return (
    <section className="ProductListingOrg min-h-screen sec_padding bg-[#F5F5F5]">
      <div className="container">
        <Breadcrumb productsCardData={productsCardData} params={params} />
        <div className="flex gap-8">
          <aside className="w-3/12 bg-white sticky top-[40px] h-full">
            <FilterProducts value={filters} onChange={setFilters} />
          </aside>
          <div className="w-9/12">
            <ProductListingCardsSection
              data={filteredData}
              isLoading={showLoading}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductListingOrg;
