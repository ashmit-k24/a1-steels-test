"use client";

import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type NavLink = {
  title: string;
  url: string;
};

type TopNavbarItem = {
  navlink: NavLink;
};

interface TopNavbarProps {
  data?: TopNavbarItem[];
}

const FALLBACK_LINKS: TopNavbarItem[] = [
  { navlink: { title: "About Us", url: "#" } },
  { navlink: { title: "Services", url: "#" } },
  { navlink: { title: "Careers", url: "#" } },
  { navlink: { title: "FAQs", url: "#" } },
  { navlink: { title: "Sell With Us", url: "#" } },
  { navlink: { title: "Calculator", url: "#" } },
  { navlink: { title: "Blogs", url: "#" } },
];

const TopNavbar: React.FC<TopNavbarProps> = ({ data }) => {
  const items = Array.isArray(data) && data.length > 0 ? data : FALLBACK_LINKS;

  return (
    <div className="TopNavbar flex justify-between items-center bg-white py-4">
      <Link href={"/"}>
        <div className="logo">
          <Image
            src={IMAGE_URLS.A1_STEELS}
            width={150}
            height={150}
            className="w-[150px] h-[30px] object-contain"
            alt="logo"
          />
        </div>
      </Link>

      <ul className="navlinks flex gap-14 text-[#0F0F0F]">
        {items.map((item, idx) => (
          <li key={idx}>
            <Link
              href={item.navlink.url}
              className="transition-all hover:text-theme"
            >
              {item.navlink.title}
            </Link>
          </li>
        ))}
      </ul>

      <ThemeButton>Contact</ThemeButton>
    </div>
  );
};

export default TopNavbar;
