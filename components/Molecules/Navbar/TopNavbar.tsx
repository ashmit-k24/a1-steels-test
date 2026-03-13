"use client";

import { useProductContext } from "@/context/ProductContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";

import DesktopRightCol from "./DesktopRightCol";
import HamburgerToggle from "./HamburgerToggle";
import Logo from "./Logo";
import MobileNavbar from "./MobileNavbar";

import { useProductsByCategory } from "@/providers/useProductsByCategory";
import VendorModal from "./VendorModel";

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
  isVendorHide?: string;
}

const FALLBACK_LINKS: TopNavbarItem[] = [
  { navlink: { title: "Home", url: "/" } },
  { navlink: { title: "About Us", url: "#" } },
  { navlink: { title: "Careers", url: "#" } },
  { navlink: { title: "Calculator", url: "#" } },
  { navlink: { title: "Blogs", url: "#" } },
];

const TopNavbar: React.FC<TopNavbarProps> = ({ data, isVendorHide }) => {
  const shouldHideVendor =
    typeof isVendorHide === "string" && isVendorHide.toLowerCase() === "hide";
  const baseItems =
    Array.isArray(data) && data.length > 0 ? data : FALLBACK_LINKS;
  const items = baseItems.filter((item) => {
    const title = item.navlink.title.toLowerCase();

    if (shouldHideVendor && title === "vendor onboarding") {
      return false;
    }

    return true;
  });
  const router = useRouter();
  const { products } = useProductContext();

  const isMobile = useMediaQuery({ query: "(max-width: 1280px)" });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);

  const isProducts = (title: string) => title.toLowerCase() === "products";

  const {
    data: categoriesData,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useProductsByCategory();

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

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (isMobile && isMenuOpen) {
      setShowMobileNav(true);
    }

    if (!isMenuOpen) {
      const timeout = setTimeout(() => {
        setShowMobileNav(false);
        setIsProductsOpen(false);
      }, 230);

      return () => clearTimeout(timeout);
    }
  }, [isMenuOpen, isMobile]);

  return (
    <>
      <div className="TopNavbar container relative w-screen flex justify-between items-center !py-4">
        {/* Logo */}
        <Logo />

        {/* Desktop Nav */}
        <ul className="navlinks hidden xl:flex gap-12 text-[#0F0F0F]">
          {items
            .filter((item) => !isProducts(item.navlink.title))
            .map((item, idx) => {
              const isVendor =
                item.navlink.title.toLowerCase() === "vendor onboarding";

              return (
                <li key={idx}>
                  {isVendor ? (
                    <button
                      type="button"
                      onClick={() => setIsVendorModalOpen(true)}
                      className="transition-all hover:cursor-pointer hover:text-[#E5383B]"
                    >
                      {item.navlink.title}
                    </button>
                  ) : (
                    <Link
                      href={item.navlink.url}
                      className="transition-all hover:text-[#E5383B]"
                      prefetch={false}
                    >
                      {item.navlink.title}
                    </Link>
                  )}
                </li>
              );
            })}
        </ul>

        {/* Right side */}
        <div className="last-col flex items-center gap-3">
          <DesktopRightCol
            productsCount={products?.length ?? 0}
            onCartClick={() => router.push("/add-to-cart")}
          />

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
            isOpen={isMenuOpen}
            isProductsOpen={isProductsOpen}
            onToggleProducts={handleToggleProducts}
            onCloseMenu={handleCloseMenu}
            isProducts={isProducts}
            categories={categoriesData}
            isCategoriesLoading={isCategoriesLoading}
            isCategoriesError={isCategoriesError}
            onVendorClick={() => {
              setIsMenuOpen(false);
              setIsVendorModalOpen(true);
            }}
          />
        )}
      </div>

      {/* Vendor Modal */}
      <VendorModal
        open={isVendorModalOpen}
        onOpenChange={setIsVendorModalOpen}
      />
    </>
  );
};

export default TopNavbar;
