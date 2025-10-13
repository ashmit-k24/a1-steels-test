import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    <nav className="Navbar py-4 bg-gray-300">
      <div className="container">
        <Image src={IMAGE_URLS.A1_STEELS} width={150} height={150} alt="logo" />
      </div>
    </nav>
  );
};

export default Navbar;
