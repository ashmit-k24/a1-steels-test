"use client";

import { Button } from "@/components/ui/button";
import { useProductContext } from "@/context/ProductContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { useProductCategories } from "@/providers/useProductCategories";
import DesktopRightCol from "./DesktopRightCol";
import MobileNavbar from "./MobileNavbar";

export type NavLink = {
  title: string;
  url: string;
  isMobile?: boolean;
};

export type TopNavbarItem = {
  navlink: NavLink;
};

interface TopNavbarProps {
  data?: TopNavbarItem[];
}

const FALLBACK_LINKS: TopNavbarItem[] = [
  { navlink: { title: "About Us", url: "#" } },
  { navlink: { title: "Services", url: "#" } },
  { navlink: { title: "Careers", url: "#" } },
  { navlink: { title: "Products", url: "/products" } }, // URL can be anything; used as base
  { navlink: { title: "FAQs", url: "#" } },
  { navlink: { title: "Sell With Us", url: "#" } },
  { navlink: { title: "Calculator", url: "#" } },
  { navlink: { title: "Blogs", url: "#" } },
];

const TopNavbar: React.FC<TopNavbarProps> = ({ data }) => {
  const items = Array.isArray(data) && data.length > 0 ? data : FALLBACK_LINKS;
  const router = useRouter();
  const { products } = useProductContext();

  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  // Auto-detect "Products" by title (case-insensitive)
  const isProducts = (title: string) => title.toLowerCase() === "products";

  // Fetch product categories (used for the Products submenu)
  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useProductCategories({
    per_page: 50,
    hide_empty: true,
  });

  // Close menus when switching back to desktop
  useEffect(() => {
    if (!isMobile) {
      setIsMenuOpen(false);
      setIsProductsOpen(false);
    }
  }, [isMobile]);

  const handleToggleProducts = () => {
    setIsProductsOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
    setIsProductsOpen(false);
  };
  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden"; // <html>
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      // cleanup on unmount
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <div className="TopNavbar container relative flex justify-between items-center !py-4">
      {/* Logo */}
      <Logo />

      {/* Desktop Nav Links → hide Products (mobile-only behaviour) */}
      <ul className="navlinks hidden lg:flex gap-12 text-[#FFFFFF]">
        {items
          .filter((item) => !isProducts(item.navlink.title))
          .map((item, idx) => (
            <li key={idx}>
              <Link
                href={item.navlink.url}
                className="transition-all hover:text-[#FEDC30]"
              >
                {item.navlink.title}
              </Link>
            </li>
          ))}
      </ul>

      {/*Desktop Right Side */}
      <div className="last-col flex items-center gap-3">
        {/* Desktop Contact */}
        <DesktopRightCol
          productsCount={products?.length ?? 0}
          onCartClick={() => router.push("/add-to-cart")}
        />

        {/* Mobile Hamburger */}
        {isMobile && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="ml-1 hover:bg-white/5 bg-[#FEDC30]"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </Button>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && isMenuOpen && (
        <MobileNavbar
          items={items}
          isProductsOpen={isProductsOpen}
          onToggleProducts={handleToggleProducts}
          onCloseMenu={handleCloseMenu}
          isProducts={isProducts}
          categories={categories}
          isCategoriesLoading={isCategoriesLoading}
          isCategoriesError={isCategoriesError}
        />
      )}
    </div>
  );
};

export default TopNavbar;
