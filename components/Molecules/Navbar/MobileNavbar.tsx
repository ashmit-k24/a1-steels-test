"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import ProductCategoryListMob from "./ProductCategoryListMob";
import { ProductsByCategoryResponse } from "@/providers/useProductsByCategory";
import { TopNavbarItem } from "./TopNavbar";

interface MobileNavbarProps {
  items: TopNavbarItem[];
  isOpen: boolean; // 👈 drives animation
  isProductsOpen: boolean;
  onToggleProducts: () => void;
  onCloseMenu: () => void;
  isProducts: (title: string) => boolean;
  categories: ProductsByCategoryResponse | undefined;
  isCategoriesLoading: boolean;
  isCategoriesError: boolean;
  onVendorClick: () => void;
}

const MobileNavbar: React.FC<MobileNavbarProps> = ({
  items,
  isOpen,
  isProductsOpen,
  onToggleProducts,
  onCloseMenu,
  isProducts,
  categories,
  isCategoriesLoading,
  isCategoriesError,
  onVendorClick,
}) => {
  const [animatedOpen, setAnimatedOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => setAnimatedOpen(true));
    } else {
      setAnimatedOpen(false);
    }
  }, [isOpen]);

  return (
    <>
      <div
        className={`
          mobile-nav-panel ${animatedOpen ? "open" : ""}
          absolute top-full left-0 w-full z-50
          bg-theme/90 text-white shadow-lg
          h-screen backdrop-blur-sm
        `}
      >
        <div className="flex flex-col justify-between h-[calc(100vh-150px)]">
          <ul className="flex flex-col px-4 py-3 gap-6">
            {!isProductsOpen &&
              items
                .filter((item) => !isProducts(item.navlink.title))
                .map((item, idx) => {
                  const isVendor =
                    item.navlink.title.toLowerCase() === "vendor onboarding";
                  return (
                    <li key={`normal-${idx}`}>
                      {isVendor ? (
                        <button
                          type="button"
                          className="block w-full py-2 text-left text-sm font-medium tracking-wide hover:text-[#FEDC30] hover:bg-white/5 rounded-md transition-colors duration-150"
                          onClick={onVendorClick}
                        >
                          {item.navlink.title}
                        </button>
                      ) : (
                        <Link
                          href={item.navlink.url}
                          className="block w-full py-2 text-sm font-medium tracking-wide hover:text-[#FEDC30] hover:bg-white/5 rounded-md transition-colors duration-150"
                          onClick={onCloseMenu}
                        >
                          {item.navlink.title}
                        </Link>
                      )}
                    </li>
                  );
                })}

            {items
              .filter((item) => isProducts(item.navlink.title))
              .map((item, idx) => (
                <li key={`products-${idx}`}>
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
          </ul>

          <div className="pt-2 px-3 border-t border-white/10 mt-2">
            <ThemeButton
              variant="primary"
              href="/contact-us"
              className="w-full bg-black/90 lg:bg-theme relative justify-center"
              onClick={onCloseMenu}
            >
              Contact
            </ThemeButton>
          </div>
        </div>
      </div>

      <style>{`
        .mobile-nav-panel {
          opacity: 0;
          transform: translateY(-16px);
          transition:
            opacity 220ms ease-out,
            transform 220ms ease-out;
          will-change: opacity, transform;
        }

        .mobile-nav-panel.open {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </>
  );
};

export default MobileNavbar;
