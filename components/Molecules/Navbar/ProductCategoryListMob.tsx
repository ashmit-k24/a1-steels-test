"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useProductsByCategorySlugForNavbar } from "@/providers/useProductsByCategorySlugForNavbar";

interface Category {
  id: number | string;
  name: string;
  slug: string;
}

interface ProductCategoryListMobProps {
  categories?: Category[];
  isLoading: boolean; // loading categories
  isError: boolean; // error loading categories
  onSelect: () => void; // close submenu + close mobile menu
}

type CategoryAccordionItemProps = {
  cat: Category;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: () => void;
};

/**
 * Single category row with expand/collapse behaviour
 * and product list inside.
 * It is *controlled* via `isOpen` and `onToggle`
 * so the parent can ensure only one is open at a time.
 */
const CategoryAccordionItem: React.FC<CategoryAccordionItemProps> = ({
  cat,
  isOpen,
  onToggle,
  onSelect,
}) => {
  // Products are fetched regardless of isOpen (prefetch behaviour)
  const {
    data: products,
    isLoading,
    isError,
  } = useProductsByCategorySlugForNavbar(cat.slug, {
    per_page: 100,
  });

  return (
    <div className="space-y-2">
      {/* Category header row */}
      <button
        type="button"
        className="flex w-full items-center justify-between py-2 text-sm font-medium tracking-wide hover:text-[#FEDC30] hover:bg-white/5 rounded-md transition-colors duration-200"
        onClick={onToggle}
      >
        <span>{cat.name}</span>
        {isOpen ? (
          <ChevronUp size={18} className="transition-transform duration-200" />
        ) : (
          <ChevronDown
            size={18}
            className="transition-transform duration-200"
          />
        )}
      </button>

      {/* Animated products list (slide + fade) */}
      <div
        className={`
          ml-3 border-l border-white/50 pl-3 pr-1
          overflow-hidden transition-all duration-500 ease-out
          ${isOpen ? "max-h-[600px] opacity-100 mt-1 pb-2" : "max-h-0 opacity-0 mt-0 pb-0"}
        `}
      >
        <div
          className="space-y-1 overflow-y-auto max-h-56 custom-scrollbar-thin"
          data-lenis-prevent
        >
          {isLoading && (
            <p className="text-[11px] text-gray-300 py-1">
              Loading products...
            </p>
          )}

          {isError && (
            <p className="text-[11px] text-red-300 py-1">
              Failed to load products.
            </p>
          )}

          {products &&
            products.map((prod) => (
              <Link
                key={prod.id}
                href={`/${cat.slug}/${prod.slug}`} // adjust href to match your real product route
                className="block w-full py-1.5 text-xs font-medium tracking-wide hover:text-[#FEDC30] hover:bg-white/5 rounded-md transition-colors duration-150"
                onClick={onSelect}
              >
                {prod.title.rendered}
              </Link>
            ))}

          {products && products.length === 0 && !isLoading && !isError && (
            <p className="text-[11px] text-gray-300 py-1">
              No products found for this category.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductCategoryListMob: React.FC<ProductCategoryListMobProps> = ({
  categories,
  isLoading,
  isError,
  onSelect,
}) => {
  // 🧠 Keep track of which category is currently open (by slug)
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const handleToggle = (slug: string) => {
    setOpenSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="mt-4 space-y-2 pl-3 border-l border-white/50">
      {/* Loading categories */}
      {isLoading && (
        <p className="text-xs text-gray-300 py-1">Loading categories...</p>
      )}

      {/* Error loading categories */}
      {isError && (
        <p className="text-xs text-red-300 py-1">Failed to load categories.</p>
      )}

      {/* Empty state for categories */}
      {categories && categories.length === 0 && !isLoading && !isError && (
        <p className="text-xs text-gray-300 py-1">No categories available.</p>
      )}

      {/* Category list with accordions */}
      {categories &&
        categories.map((cat) => (
          <CategoryAccordionItem
            key={cat.id}
            cat={cat}
            isOpen={openSlug === cat.slug}
            onToggle={() => handleToggle(cat.slug)}
            onSelect={onSelect}
          />
        ))}
    </div>
  );
};

export default ProductCategoryListMob;
