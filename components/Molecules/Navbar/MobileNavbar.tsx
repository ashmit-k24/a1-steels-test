"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import ProductCategoryListMob from "./ProductCategoryListMob";
import type { ProductCategoriesResponse } from "@/providers/useProductCategories";
import { TopNavbarItem } from "./TopNavbar";

interface MobileNavbarProps {
  items: TopNavbarItem[];
  isProductsOpen: boolean;
  onToggleProducts: () => void;
  onCloseMenu: () => void;
  isProducts: (title: string) => boolean;
  categories: ProductCategoriesResponse | undefined;
  isCategoriesLoading: boolean;
  isCategoriesError: boolean;
}

const MobileNavbar: React.FC<MobileNavbarProps> = ({
  items,
  isProductsOpen,
  onToggleProducts,
  onCloseMenu,
  isProducts,
  categories,
  isCategoriesLoading,
  isCategoriesError,
}) => {
  return (
    <div
      className="
        absolute top-full left-0 w-full z-50
        bg-theme/90 text-white shadow-lg
        mobile-nav-slide-in h-screen
      "
    >
      <div className="flex flex-col justify-between h-[86%]">
        <ul className="flex flex-col px-4 py-3 gap-6 ">
          {/* Normal items (everything except Products) */}
          {!isProductsOpen &&
            items
              .filter((item) => !isProducts(item.navlink.title))
              .map((item, idx) => (
                <li key={`normal-${idx}`}>
                  <Link
                    href={item.navlink.url}
                    className="block w-full py-2 text-sm font-medium tracking-wide hover:text-[#FEDC30] hover:bg-white/5 rounded-md transition-colors duration-150"
                    onClick={onCloseMenu}
                  >
                    {item.navlink.title}
                  </Link>
                </li>
              ))}

          {/* Products — mobile only, opens submenu with categories */}
          {items
            .filter((item) => isProducts(item.navlink.title))
            .map((item, idx) => (
              <li key={`products-${idx}`}>
                {/* Products main row */}
                <button
                  type="button"
                  className={`flex ${
                    isProductsOpen ? "bg-white/5 px-2" : ""
                  } w-full items-center justify-between py-2 text-sm font-medium tracking-wide hover:text-[#FEDC30] hover:bg-white/5 rounded-md transition-colors duration-150`}
                  onClick={onToggleProducts}
                >
                  <span className="flex gap-2">
                    {isProductsOpen && <ChevronRight size={18} />}
                    {item.navlink.title}
                  </span>
                  {!isProductsOpen && <ChevronRight size={18} />}
                </button>

                {/* Products submenu with categories */}
                {isProductsOpen && (
                  <ProductCategoryListMob
                    categories={categories}
                    isLoading={isCategoriesLoading}
                    isError={isCategoriesError}
                    onSelect={onCloseMenu}
                  />
                )}
              </li>
            ))}

          {/* CONTACT BUTTON */}
        </ul>
        <li className="pt-2 px-3 border-t border-white/10 mt-2">
          <ThemeButton
            variant="primary"
            className="w-full relative justify-center"
            onClick={onCloseMenu}
          >
            Contact
          </ThemeButton>
        </li>
      </div>
    </div>
  );
};

export default MobileNavbar;
