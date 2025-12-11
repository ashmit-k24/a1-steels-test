"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import DropdownPanel from "./DropdownPanel";
import { useProductsByCategorySlugForNavbar } from "@/providers/useProductsByCategorySlugForNavbar";

type Pos = { left: number; top: number; width: number };
const GUTTER_VW = 7;
const PANEL_MAX_W = 934;
const GAP_Y = 6;

type WPProductCategory = {
  id: number;
  name: string;
  slug: string;
  description: string;
  link?: string;
  acf?: {
    featured_image?: {
      url?: string;
      alt?: string;
      title?: string;
    };
  };
};

interface SubCategoryNavLinksProps {
  categories?: WPProductCategory[];
}

function PrefetchBySlug({ slug }: { slug?: string }) {
  useProductsByCategorySlugForNavbar(slug);

  console.log(slug, "slug");

  if (!slug) return null;
  return null;
}

/** ------------------------------- Main component ------------------------------- */
const SubCategoryNavLinks: React.FC<SubCategoryNavLinksProps> = ({
  categories,
}) => {
  const triggerRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [pos, setPos] = useState<Pos | null>(null);

  // Fallback items (shown before categories load)
  // const FALLBACK: Array<{ label: string; href: string }> = [
  //   { label: "Structural section", href: "#" },
  //   { label: "Roofing sheets", href: "#" },
  //   { label: "Rainforcement bars", href: "#" },
  //   { label: "Cements", href: "#" },
  //   { label: "Wall Putty", href: "#" },
  //   { label: "Bitumen", href: "#" },
  //   { label: "Paints", href: "#" },
  //   { label: "ACC Blocks", href: "#" },
  // ];
  const FALLBACK: Array<{ label: string; href: string }> = [
    { label: "Structural section", href: "#" },
    { label: "Tube", href: "#" },
    { label: "Flat Products", href: "#" },
    { label: "Bar", href: "#" },
    { label: "Mesh", href: "#" },
  ];

  // Build real categories list
  const realList = useMemo(
    () =>
      Array.isArray(categories) && categories.length > 0
        ? categories.map((c) => ({
            label: c.name,
            slug: c.slug,
            description: c.description,
            href: c.link || `/product-category/${c.slug}`,
            imageUrl: c.acf?.featured_image?.url,
            imageAlt:
              c.acf?.featured_image?.alt ||
              c.acf?.featured_image?.title ||
              c.name,
          }))
        : [],
    [categories],
  );

  // If no categories yet -> show fallback links
  const hasRealCategories = realList.length > 0;

  const list: Array<{
    label: string;
    href: string;
    description?: string;
    slug?: string;
    imageUrl?: string;
    imageAlt?: string;
  }> = hasRealCategories
    ? realList
    : FALLBACK.map((f) => ({ label: f.label, href: f.href }));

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
    setPos({ left, top, width });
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

  // 🔥 Prefetch products for every real category (no hover delay, unique keys)
  const Prefetchers = useMemo(
    () =>
      hasRealCategories
        ? realList
            .filter((c) => !!c.slug)
            .map((c) => (
              <PrefetchBySlug key={`prefetch-${c.slug}`} slug={c.slug} />
            ))
        : null,
    [hasRealCategories, realList],
  );

  return (
    <>
      {Prefetchers}

      <ul className="sub-category-nav-links flex justify-center gap-10 whitespace-nowrap">
        {list.map((cat, idx) => {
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
                {cat.label}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  className={`transition-all duration-500 ${isActive ? "rotate-180" : ""}`}
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.573929 1.8233C0.475357 1.72473 0.475357 1.56491 0.573929 1.46634L1.46634 0.573929C1.56492 0.475357 1.72473 0.475357 1.8233 0.573929L6.06836 4.81899L10.3134 0.573929C10.4119 0.475357 10.5718 0.475357 10.6704 0.573929L11.5627 1.46634C11.6614 1.56491 11.6614 1.72473 11.5627 1.8233L6.24684 7.13924C6.14827 7.23778 5.98845 7.23778 5.88988 7.13924L0.573929 1.8233Z"
                    className={`transition-colors duration-300 ${
                      isActive
                        ? "fill-theme"
                        : "fill-white group-hover:fill-theme"
                    }`}
                  />
                </svg>
              </Link>
            </li>
          );
        })}
      </ul>

      {hasRealCategories && openIndex !== null && pos && list[openIndex] && (
        <DropdownPanel
          key={`dd-${list[openIndex].slug ?? openIndex}`}
          pos={pos}
          slug={list[openIndex].slug}
          description={list[openIndex].description}
          onClose={() => setOpenIndex(null)}
          imageUrl={list[openIndex].imageUrl}
          imageAlt={list[openIndex].imageAlt}
        />
      )}
    </>
  );
};

export default SubCategoryNavLinks;
