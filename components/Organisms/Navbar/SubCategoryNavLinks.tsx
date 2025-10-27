"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import DropdownPanel from "./DropdownPanel";
import { useProductsByCategorySlugForNavbar } from "@/providers/useProductsByCategorySlugForNavbar";

type Pos = { left: number; top: number; width: number };
const GUTTER_VW = 7;
const PANEL_MAX_W = 934;
const GAP_Y = 6;

// categories coming from /wp-json/wp/v2/product-cat?_fields=id,name,slug,link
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

  console.log(categories, "categories");

  // Fallback items (shown before categories load)
  const FALLBACK: Array<{ label: string; href: string }> = [
    { label: "Structural Steel", href: "#" },
    { label: "Roofing sheets", href: "#" },
    { label: "Rainforcement bars", href: "#" },
    { label: "Cements", href: "#" },
    { label: "Wall Putty", href: "#" },
    { label: "Bitumen", href: "#" },
    { label: "Paints", href: "#" },
    { label: "ACC Blocks", href: "#" },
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

  const hasCategories = list.length > 0;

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

      <ul className="sub-category-nav-links flex justify-center gap-6 whitespace-nowrap">
        {hasCategories &&
          list.map((cat, idx) => (
            <li
              key={cat.slug ? `cat-${cat.slug}` : `cat-${cat.label}-${idx}`} // unique key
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
                className="text-white transition-all duration-300 flex items-center gap-1.5 py-2"
              >
                {cat.label}
                <Image
                  src={IMAGE_URLS.ARROW_DOWN}
                  width={12}
                  height={7}
                  alt="arrow down"
                  className={`transition-all  duration-200 ${
                    hasRealCategories && openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </li>
          ))}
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
