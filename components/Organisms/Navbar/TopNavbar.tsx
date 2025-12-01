"use client";

import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  const router = useRouter();

  return (
    <div className="TopNavbar container flex justify-between items-center !py-4">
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

      <ul className="navlinks flex gap-12 text-[#FFFFFF]">
        {items.map((item, idx) => (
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

      <div className="last-col flex gap-3">
        <ThemeButton variant="primary" href="/contact-us">
          Contact
        </ThemeButton>
        <Button
          className="px-0 m-0 relative top-1 !bg-transparent cursor-pointer"
          onClick={() => {
            router.push("/add-to-cart");
          }}
        >
          <Image
            src={IMAGE_URLS.SHOPPING_CART}
            width={26}
            height={26}
            alt="shopping cart"
            className="w-[26px] h-[26px] object-contain"
          />
        </Button>
      </div>
    </div>
  );
};

export default TopNavbar;
