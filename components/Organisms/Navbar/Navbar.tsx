"use client";

import React from "react";
import SubCategoryNavLinks from "../../Molecules/Navbar/SubCategoryNavLinks";
import TopNavbar from "../../Molecules/Navbar/TopNavbar";
import { useNavbarData } from "@/providers/useNavbarData";
import { useMediaQuery } from "react-responsive";
import type { PageRecord } from "@/types/page";

type NavLink = { title: string; url: string };

type TopNavbarItem = { navlink: NavLink };
type TopNavbarSection = TopNavbarItem[];

type SubCategoryNavLinksBlock = {
  link: NavLink;
  image: { url: string; title: string; alt: string };
  description: string;
  navlinks: Array<{ navlink: NavLink }>;
};
type BottomNavbarItem = { sub_category_navlinks: SubCategoryNavLinksBlock };
type BottomNavbarSection = BottomNavbarItem[];

interface NavbarSection {
  top_navbar?: TopNavbarSection;
  bottom_navbar?: BottomNavbarSection;
  show_or_hide_vendor_onboarding?: string;
  hidden_category?: Array<{
    category_slug: string;
  }>;
}
interface NavbarACF {
  navbar_section?: NavbarSection;
}
interface NavbarData {
  acf?: NavbarACF;
}

interface NavbarProps {
  initialNavbarData?: PageRecord | null;
}

const Navbar: React.FC<NavbarProps> = ({ initialNavbarData = null }) => {
  const hasValidServerData = Boolean(
    initialNavbarData &&
      typeof initialNavbarData === "object" &&
      "acf" in initialNavbarData,
  );

  const { data } = useNavbarData(hasValidServerData ? initialNavbarData : null);
  const isMobile = useMediaQuery({ query: "(max-width: 1280px)" });

  const typed = data as NavbarData | undefined;

  const navbarSection = typed?.acf?.navbar_section;
  const topNavbar: TopNavbarSection | undefined = navbarSection?.top_navbar;

  return (
    <nav className="Navbar fixed top-0 xl:static w-full lg:w-auto z-[9999]">
      <div className="bg-[#ffffff]">
        <TopNavbar
          data={topNavbar}
          isVendorHide={navbarSection?.show_or_hide_vendor_onboarding}
        />
      </div>
      {!isMobile && (
        <div className="sub-category-nav hidden md:block bg-[#000000] py-2">
          <div className="container flex justify-center">
            <SubCategoryNavLinks />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
