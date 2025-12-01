"use client";

import React from "react";
import SubCategoryNavLinks from "../../Molecules/Navbar/SubCategoryNavLinks";
import TopNavbar from "../../Molecules/Navbar/TopNavbar";
import { useNavbarData } from "@/providers/useNavbarData";
import { useProductCategories } from "@/providers/useProductCategories";
import { useMediaQuery } from "react-responsive";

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
}
interface NavbarACF {
  navbar_section?: NavbarSection;
}
interface NavbarData {
  acf?: NavbarACF;
}

const Navbar: React.FC = () => {
  const { data } = useNavbarData();
  const { data: productCategories } = useProductCategories();
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

  const typed = data as NavbarData | undefined;

  const navbarSection = typed?.acf?.navbar_section;
  const topNavbar: TopNavbarSection | undefined = navbarSection?.top_navbar;

  return (
    <nav className="Navbar fixed top-0 lg:static w-full lg:w-auto z-[9999]">
      <div className="bg-[#007956]">
        <TopNavbar data={topNavbar} />
      </div>
      {!isMobile && (
        <div className="sub-category-nav hidden md:block bg-[#F0F0F0] py-2">
          <div className="container flex justify-center">
            <SubCategoryNavLinks categories={productCategories} />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
