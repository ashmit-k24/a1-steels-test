"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { decodeEntities } from "@/utils/decodeEntities";
import { useProductsByCategorySlugForNavbar } from "@/providers/useProductsByCategorySlugForNavbar";
import { IMAGE_URLS } from "@/constants/images.constants";
import { SanitizeHtml } from "@/utils/sanitizeHtml";

// Type for the position of dropdown (from parent)
export type Pos = { left: number; top: number; width: number };

interface DropdownPanelProps {
  pos: Pos;
  slug?: string;
  description?: string;
  onClose: () => void;
  imageUrl?: string;
  imageAlt?: string;
}

const DropdownPanel: React.FC<DropdownPanelProps> = ({
  pos,
  slug,
  onClose,
  imageUrl,
  imageAlt,
  description,
}) => {
  const { data, isLoading, error } = useProductsByCategorySlugForNavbar(
    slug || "",
  );

  console.log(data, "data");
  console.log(name, "useProductsByCategorySlugForNavbar");

  return (
    <div
      onMouseLeave={onClose}
      onBlur={onClose}
      style={{
        position: "fixed",
        left: `${pos.left}px`,
        top: `${pos.top + 2}px`,
        width: `${pos.width}px`,
        zIndex: 60,
        animation: "fadeUp 0.35s ease-out forwards",
        willChange: "transform, opacity",
      }}
      className="dropdown-menu bg-white shadow-2xl border border-neutral-200 rounded-b-md"
    >
      <div className="px-4 sm:px-6 lg:px-8 py-6 md:flex md:items-start md:gap-0">
        {/* Left column (image + description) */}
        <div className="hidden md:block max-w-full md:max-w-[304px] md:shrink-0 pr-12 border-r border-neutral-300">
          <div className="relative w-full overflow-hidden">
            <Image
              src={imageUrl || IMAGE_URLS.PLACEHOLDER}
              alt={imageAlt || "Category"}
              width={304}
              height={158}
              className="object-cover w-[304px] h-[158px] rounded-[6px]"
            />
          </div>
          <p
            className="prose mt-5 text-black text-[16px] font-medium"
            dangerouslySetInnerHTML={{
              __html: SanitizeHtml(description) || "",
            }}
          />
        </div>

        {/* Right column (product links) */}
        <div className="w-full md:w-7/12 md:shrink-0 mt-4 md:mt-0 md:pl-8">
          {isLoading ? (
            <div className="text-sm py-10 text-neutral-600">Loading…</div>
          ) : error ? (
            <div className="text-sm py-10 text-red-600">
              Failed to load products.
            </div>
          ) : !data?.length ? (
            <div className="text-sm py-10 text-neutral-600">
              No products found.
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-2 gap-y-1">
              {data.map(
                (p: {
                  id: number;
                  slug: string;
                  title: { rendered: string };
                }) => (
                  <Link
                    key={p.id}
                    href={`/${slug}/${p.slug}`}
                    className="block rounded-lg px-3 transition-all duration-500 py-1 hover:text-theme"
                  >
                    {decodeEntities(p.title?.rendered || "")}
                  </Link>
                ),
              )}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default DropdownPanel;
