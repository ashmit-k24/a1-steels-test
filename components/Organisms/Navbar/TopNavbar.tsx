import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const TopNavbar = () => {
  return (
    <div className="TopNavbar flex justify-between items-center bg-white py-4">
      <div className="logo">
        <Image src={IMAGE_URLS.A1_STEELS} width={150} height={150} alt="logo" />
      </div>
      <ul className="navlinks flex gap-14">
        <li>
          <Link href={"#"}>About us</Link>
        </li>
        <li>
          <Link href={"#"}>About us</Link>
        </li>
        <li>
          <Link href={"#"}>About us</Link>
        </li>
        <li>
          <Link href={"#"}>About us</Link>
        </li>
        <li>
          <Link href={"#"}>About us</Link>
        </li>
        <li>
          <Link href={"#"}>About us</Link>
        </li>
      </ul>
      <ThemeButton>Contact</ThemeButton>
    </div>
  );
};

export default TopNavbar;
