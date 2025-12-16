"use client";

import { useProductContext } from "@/context/ProductContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import Logo from "./Logo";
import { useProductCategories } from "@/providers/useProductCategories";
import DesktopRightCol from "./DesktopRightCol";
import MobileNavbar from "./MobileNavbar";
import HamburgerToggle from "./HamburgerToggle";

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
  const [showMobileNav, setShowMobileNav] = useState(false);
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

  useEffect(() => {
    if (isMobile && isMenuOpen) {
      // Open → show immediately
      setShowMobileNav(true);
    }

    if (!isMenuOpen) {
      // Close → wait for animation to finish before unmount
      const timeout = setTimeout(() => {
        setShowMobileNav(false);
        setIsProductsOpen(false); // also close Products submenu
      }, 230); // slightly more than 220ms CSS transition

      return () => clearTimeout(timeout);
    }
  }, [isMenuOpen, isMobile]);

  return (
    <div className="TopNavbar container relative flex justify-between items-center !py-4">
      {/* Logo */}
      <Logo />

      {/* Desktop Nav Links → hide Products (mobile-only behaviour) */}
      <ul className="navlinks hidden lg:flex gap-12 text-[#0F0F0F]">
        {items
          .filter((item) => !isProducts(item.navlink.title))
          .map((item, idx) => (
            <li key={idx}>
              <Link
                href={item.navlink.url}
                className="transition-all hover:text-[#E5383B]"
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
          <HamburgerToggle
            isOpen={isMenuOpen}
            onToggle={() => setIsMenuOpen((prev) => !prev)}
            className="ml-1"
          />
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && showMobileNav && (
        <MobileNavbar
          items={items}
          isOpen={isMenuOpen} // 🔥 drives animation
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
