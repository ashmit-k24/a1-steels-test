"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { decodeEntities } from "@/utils/decodeEntities";
import {
  ProductsByCategoryResponse,
  CategoryBlock,
} from "@/providers/useProductsByCategory";

interface ProductCategoryListMobProps {
  categories?: ProductsByCategoryResponse;
  isLoading: boolean; // loading categories
  isError: boolean; // error loading categories
  onSelect: () => void; // close submenu + close mobile menu
}

type CategoryAccordionItemProps = {
  cat: CategoryBlock;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: () => void;
};

/**
 * Single category row with expand/collapse behaviour
 * and product list inside.
 */
const CategoryAccordionItem: React.FC<CategoryAccordionItemProps> = ({
  cat,
  isOpen,
  onToggle,
  onSelect,
}) => {
  return (
    <div className="space-y-2">
      {/* Category header row */}
      <button
        type="button"
        className="flex w-full items-center justify-between py-2 text-sm font-medium tracking-wide hover:text-[#FEDC30] hover:bg-white/5 rounded-md transition-colors duration-200"
        onClick={onToggle}
      >
        <span>{decodeEntities(cat.title)}</span>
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
          ${isOpen ? "max-h-[800px] opacity-100 mt-1 pb-2" : "max-h-0 opacity-0 mt-0 pb-0"}
        `}
      >
        <div
          className="space-y-4 overflow-y-auto max-h-[500px] custom-scrollbar-thin"
          data-lenis-prevent
        >
          {Object.values(cat.children).map((child, childIdx) => (
            <div
              key={child.slug}
              className={`space-y-1 ${childIdx !== Object.keys(cat.children).length - 1 ? "border-b border-white/10 pb-4" : ""}`}
            >
              <h4 className="text-xs font-bold text-gray-900 mb-2 uppercase underline underline-offset-3 tracking-wider">
                {decodeEntities(child.title)}
              </h4>
              <div className="grid grid-cols-1 gap-1">
                {child.products?.map((prod) => (
                  <Link
                    key={prod.id}
                    href={`/${cat.slug}/${prod.slug}`}
                    className="block w-full py-1 text-xs font-medium tracking-wide hover:text-[#FEDC30] hover:bg-white/5 rounded-md transition-colors duration-150"
                    onClick={onSelect}
                  >
                    {decodeEntities(prod.title)}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {Object.keys(cat.children).length === 0 && (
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

  const categoryList = useMemo(() => {
    if (!categories) return [];
    return Object.values(categories);
  }, [categories]);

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
      {!isLoading && !isError && categoryList.length === 0 && (
        <p className="text-xs text-gray-300 py-1">No categories available.</p>
      )}

      {/* Category list with accordions */}
      {categoryList.map((cat) => (
        <CategoryAccordionItem
          key={cat.slug}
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
