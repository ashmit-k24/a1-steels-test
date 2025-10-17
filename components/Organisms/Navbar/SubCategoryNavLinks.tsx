import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SubCategoryNavLinks = () => {
  return (
    <ul className="sub-category-nav-links flex justify-center gap-6">
      <li>
        <Link href={"#"} className="text-white flex gap-1.5">
          Structural steel{" "}
          <Image
            src={IMAGE_URLS.ARROW_DOWN}
            width={12}
            height={7}
            alt="arrow down icon"
          />
        </Link>
      </li>
      <li>
        <Link href={"#"} className="text-white flex gap-1.5">
          Structural steel{" "}
          <Image
            src={IMAGE_URLS.ARROW_DOWN}
            width={12}
            height={7}
            alt="arrow down icon"
          />
        </Link>
      </li>
      <li>
        <Link href={"#"} className="text-white flex gap-1.5">
          Structural steel{" "}
          <Image
            src={IMAGE_URLS.ARROW_DOWN}
            width={12}
            height={7}
            alt="arrow down icon"
          />
        </Link>
      </li>
      <li>
        <Link href={"#"} className="text-white flex gap-1.5">
          Structural steel{" "}
          <Image
            src={IMAGE_URLS.ARROW_DOWN}
            width={12}
            height={7}
            alt="arrow down icon"
          />
        </Link>
      </li>
      <li>
        <Link href={"#"} className="text-white flex gap-1.5">
          Structural steel{" "}
          <Image
            src={IMAGE_URLS.ARROW_DOWN}
            width={12}
            height={7}
            alt="arrow down icon"
          />
        </Link>
      </li>
      <li>
        <Link href={"#"} className="text-white flex gap-1.5">
          Structural steel{" "}
          <Image
            src={IMAGE_URLS.ARROW_DOWN}
            width={12}
            height={7}
            alt="arrow down icon"
          />
        </Link>
      </li>
    </ul>
  );
};

export default SubCategoryNavLinks;
