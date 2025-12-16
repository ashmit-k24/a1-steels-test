import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Logo = () => {
  return (
    <>
      <Link href={"/"}>
        <div className="logo">
          <Image
            src={IMAGE_URLS.A1_STEELS_LOGO}
            width={150}
            height={150}
            className="w-[110px] md:w-[150px] h-[30px] object-contain"
            alt="logo"
          />
        </div>
      </Link>
    </>
  );
};

export default Logo;
