"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import DropdownPanel from "./DropdownPanel";
import { useProductsByCategory } from "@/providers/useProductsByCategory";
import { NavChevron } from "./NavChevron";
import { decodeHtml } from "@/utils/decodeHtml";

type Pos = {
  left: number;
  top: number;
  width: number;
  centerX: number;
  screenMargin: number;
};
const GUTTER_VW = 7;
const PANEL_MAX_W = 1320;
const GAP_Y = 6;

/** ------------------------------- Main component ------------------------------- */
const SubCategoryNavLinks: React.FC = () => {
  const { data: productsByCategory } = useProductsByCategory();
  const triggerRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [pos, setPos] = useState<Pos | null>(null);

  const FALLBACK: Array<{
    label: string;
    href: string;
    slug?: string;
    description?: string;
  }> = [
    { label: "Structural section", href: "#" },
    { label: "Tube", href: "#" },
    { label: "Sheets / Plates / Coils", href: "#" },
    { label: "TMT Bars", href: "#" },
    { label: "Roofing Solutions", href: "#" },
    { label: "Wire Rods & Wire Products", href: "#" },
    { label: "Fittings & Accessories", href: "#" },
  ];

  // Build real categories list from new hook data
  const realList = useMemo(() => {
    if (!productsByCategory) return [];

    return Object.values(productsByCategory).map((c) => ({
      label: c.title,
      slug: c.slug,
      description: "", // New hook doesn't provide description at this level
      href: `/product-category/${c.slug}`,
    }));
  }, [productsByCategory]);

  const hasRealCategories = realList.length > 0;

  // Base list (either real categories or fallback while loading)
  const visibleList = hasRealCategories ? realList : FALLBACK;

  const computePosition = (idx: number) => {
    const trigger = triggerRefs.current[idx];
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const vw = window.innerWidth;

    const gutterPx = (GUTTER_VW / 100) * vw;
    const width = Math.min(PANEL_MAX_W, vw - gutterPx * 2);

    const centerX = rect.left + rect.width / 2;
    let left = centerX - width / 2;

    const minLeft = gutterPx;
    const maxLeft = vw - gutterPx - width;

    if (left < minLeft) left = minLeft;
    if (left > maxLeft) left = maxLeft;

    const top = rect.bottom + GAP_Y;

    setPos({ left, top, width, centerX, screenMargin: gutterPx });
  };

  useEffect(() => {
    if (openIndex === null) return;

    const onWinChange = () => computePosition(openIndex);

    window.addEventListener("resize", onWinChange);
    window.addEventListener("scroll", onWinChange, { passive: true });

    return () => {
      window.removeEventListener("resize", onWinChange);
      window.removeEventListener("scroll", onWinChange);
    };
  }, [openIndex]);

  useEffect(() => {
    setOpenIndex(null);
  }, [visibleList.length]);

  return (
    <>
      <ul className="sub-category-nav-links flex justify-center gap-10 whitespace-nowrap">
        {visibleList.map((cat, idx) => {
          const isActive = hasRealCategories && openIndex === idx;

          return (
            <li
              key={cat.slug ? `cat-${cat.slug}` : `cat-${cat.label}-${idx}`}
              className="relative"
              onMouseEnter={
                hasRealCategories
                  ? () => {
                      setOpenIndex(idx);
                      computePosition(idx);
                    }
                  : undefined
              }
              onFocus={
                hasRealCategories
                  ? () => {
                      setOpenIndex(idx);
                      computePosition(idx);
                    }
                  : undefined
              }
            >
              <Link
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                href={"#"}
                aria-expanded={isActive}
                className={`group transition-all duration-300 flex items-center gap-1.5 py-2 ${
                  isActive ? "text-theme" : "text-white hover:text-theme"
                }`}
              >
                {decodeHtml(cat.label)}
                <NavChevron isActive={isActive} />
              </Link>
            </li>
          );
        })}
      </ul>

      {hasRealCategories &&
        openIndex !== null &&
        pos &&
        visibleList[openIndex] && (
          <DropdownPanel
            key={`dd-${visibleList[openIndex].slug ?? openIndex}`}
            pos={pos}
            slug={visibleList[openIndex].slug}
            description={visibleList[openIndex].description}
            onClose={() => setOpenIndex(null)}
          />
        )}
    </>
  );
};

export default SubCategoryNavLinks;
