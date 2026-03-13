"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";

import { decodeEntities } from "@/utils/decodeEntities";
import {
  useProductsByCategory,
  ProductItem,
} from "@/providers/useProductsByCategory";
import { IMAGE_URLS } from "@/constants/images.constants";

export type Pos = {
  left: number;
  top: number;
  width: number;
  centerX: number;
  screenMargin: number;
};

interface DropdownPanelProps {
  pos: Pos;
  slug?: string;
  description?: string;
  onClose: () => void;
}

const DropdownPanel: React.FC<DropdownPanelProps> = ({
  pos,
  slug,
  onClose,
}) => {
  const {
    data: allProductsByCategory,
    isLoading,
    error,
  } = useProductsByCategory();

  const panelRef = React.useRef<HTMLDivElement>(null);
  const [layoutState, setLayoutState] = React.useState({
    left: pos.left, // Fallback initial left
    opacity: 0,
    width: "auto" as string | number, // Start auto to measure
  });

  // Grouped products derived from the structured hook data
  const grouped = useMemo(() => {
    if (!allProductsByCategory || !slug) return [];

    // Find the category block matching the current slug
    const catBlock = Object.values(allProductsByCategory).find(
      (c) => c.slug === slug,
    );
    if (!catBlock) return [];

    // Map children categories to the grouped format
    return Object.values(catBlock.children).map((child) => [
      child.title,
      child.products || [],
    ]) as [string, ProductItem[]][];
  }, [allProductsByCategory, slug]);

  const categoryCount = grouped.length;

  console.log(allProductsByCategory, "allProductsByCategory");

  // ✅ Dynamic grid based on number of category headings
  const gridClass = useMemo(() => {
    if (categoryCount <= 1) return "grid-cols-1";
    if (categoryCount === 2) return "grid-cols-1 md:grid-cols-2";
    if (categoryCount === 3) return "grid-cols-1 md:grid-cols-3";
    if (categoryCount === 4) return "grid-cols-2 md:grid-cols-4";
    if (categoryCount === 6) return "grid-cols-2 md:grid-cols-3";
    return "grid-cols-2 md:grid-cols-3 lg:grid-cols-5";
  }, [categoryCount]);

  // Adjust position after content loads/changes
  React.useLayoutEffect(() => {
    if (!panelRef.current) return;

    // Reset to "auto" and invisible to measuring
    if (isLoading) {
      setLayoutState((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const panel = panelRef.current;
    const contentWidth = panel.offsetWidth;
    const vw = window.innerWidth;
    const gutter = pos.screenMargin || 20; // Safety margin in px

    // Ideal center: centerX - half width
    let idealLeft = pos.centerX - contentWidth / 2;

    // Clamp within viewport
    const maxLeft = vw - contentWidth - gutter;
    const minLeft = gutter;

    if (idealLeft < minLeft) idealLeft = minLeft;
    if (idealLeft > maxLeft) idealLeft = maxLeft;

    setLayoutState({
      left: idealLeft,
      width: "max-content", // Allow it to fit content
      opacity: 1,
    });
  }, [
    allProductsByCategory,
    grouped,
    isLoading,
    pos.centerX,
    pos.screenMargin,
  ]);

  return (
    <div
      ref={panelRef}
      onMouseLeave={onClose}
      onBlur={onClose}
      style={{
        position: "fixed",
        left: `${layoutState.left}px`,
        top: `${pos.top + 2}px`,
        maxWidth: `${pos.width}px`, // Constrain max width to previous logic (container bounds)
        width: "max-content",
        zIndex: 60,
        opacity: layoutState.opacity,
        transition: "opacity 0.2s ease-out",
        willChange: "transform, opacity",
      }}
      className="dropdown-menu bg-white shadow-2xl border border-neutral-200 rounded-b-md p-3"
    >
      <div
        className="px-4 sm:px-6 lg:px-0 py-6 md:flex md:items-start md:gap-0 max-h-[480px] overflow-y-auto"
        data-lenis-prevent
      >
        <div className="w-full md:w-12/12 md:shrink-0 mt-4 md:mt-0 px-5">
          {isLoading ? (
            <div className="text-sm py-10 text-neutral-600">Loading…</div>
          ) : error ? (
            <div className="text-sm py-10 text-red-600">
              Failed to load products.
            </div>
          ) : !grouped.length ? (
            <div className="text-sm py-10 text-neutral-600">
              No products found.
            </div>
          ) : (
            <div className={`grid ${gridClass}`}>
              {grouped.map(([category, items], idx) => (
                <div
                  key={category}
                  className={`px-4 ${idx !== grouped.length - 1 ? "border-r-1 border-neutral-200" : ""}`}
                >
                  <h4 className="text-[18px] font-bold text-black mb-2">
                    {decodeEntities(category)}
                  </h4>

                  <div className="flex flex-col">
                    {items.map((p) => (
                      <Link
                        key={p.id}
                        prefetch={false}
                        href={`/${slug}/${p.slug}`}
                        className="rounded-lg flex gap-2 items-center py-2 px-2 text-black hover:bg-red-50 font-light text-sm transition-all duration-300 hover:text-theme"
                      >
                        <Image
                          src={
                            p.menubar_icon ||
                            p.featured_image ||
                            IMAGE_URLS.PLACEHOLDER
                          }
                          height={30}
                          width={30}
                          alt={decodeEntities(p.title || "")}
                          title={decodeEntities(p.title || "")}
                          className="w-[30px] h-[22px] object-contain"
                        />
                        {decodeEntities(p.title || "")}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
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
