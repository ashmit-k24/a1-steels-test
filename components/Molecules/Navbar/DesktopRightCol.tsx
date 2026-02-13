"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";

interface DesktopRightColProps {
  productsCount: number;
  onCartClick: () => void;
}

const DesktopRightCol: React.FC<DesktopRightColProps> = ({
  productsCount,
  onCartClick,
}) => {
  return (
    <>
      {/* Desktop Contact */}
      <div className="hidden xl:block">
        <ThemeButton variant="primary" href="/contact-us">
          Contact
        </ThemeButton>
      </div>

      {/* Cart */}
      <Button
        className="px-0 m-0 relative top-1 !bg-transparent cursor-pointer"
        onClick={onCartClick}
      >
        <div className="img-container relative">
          <Image
            src={IMAGE_URLS.SHOPPING_CART}
            width={26}
            height={26}
            alt="shopping cart"
            className="w-[26px] h-[26px] object-contain brightness-0"
          />
          <div className="items-counter absolute -top-1 -right-1 bg-[#E5383B] w-4 h-4 rounded-full flex justify-center items-center">
            <span className="text-[9px] flex justify-center text-white">
              {productsCount}
            </span>
          </div>
        </div>
      </Button>
    </>
  );
};

export default DesktopRightCol;
