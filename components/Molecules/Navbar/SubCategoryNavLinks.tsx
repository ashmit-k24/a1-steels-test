"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import DropdownPanel from "./DropdownPanel";
import { useProductsByCategorySlugForNavbar } from "@/providers/useProductsByCategorySlugForNavbar";
import { NavChevron } from "./NavChevron";
import { decodeHtml } from "@/utils/decodeHtml";

type Pos = { left: number; top: number; width: number };
const GUTTER_VW = 7;
const PANEL_MAX_W = 1320;
const GAP_Y = 6;

type WPProductCategory = {
  id: number;
  name: string;
  slug: string;
  description: string;
  parent?: number; // 👈 important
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

  const FALLBACK: Array<{ label: string; href: string }> = [
    { label: "Structural section", href: "#" },
    { label: "Tube", href: "#" },
    { label: "Flat Products", href: "#" },
    { label: "Bar", href: "#" },
    { label: "Mesh", href: "#" },
  ];

  // Build real categories list (from WP)
  const realList = useMemo(
    () =>
      Array.isArray(categories) && categories.length > 0
        ? categories.map((c) => ({
            label: c.name,
            slug: c.slug,
            description: c.description,
            href: c.link || `/product-category/${c.slug}`,
            parent: c.parent ?? 0, // 👈 parent included
            imageUrl: c.acf?.featured_image?.url,
            imageAlt:
              c.acf?.featured_image?.alt ||
              c.acf?.featured_image?.title ||
              c.name,
          }))
        : [],
    [categories],
  );

  const hasRealCategories = realList.length > 0;

  // Base list (either real categories or fallback)
  const baseList: Array<{
    label: string;
    href: string;
    description?: string;
    slug?: string;
    parent?: number;
    imageUrl?: string;
    imageAlt?: string;
  }> = hasRealCategories
    ? realList
    : FALLBACK.map((f) => ({ label: f.label, href: f.href }));

  // ✅ Visible list: when real categories exist, only parent === 0
  // otherwise, show all fallback items
  const visibleList = hasRealCategories
    ? baseList.filter((cat) => cat.parent === 0)
    : baseList;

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

  // Recompute panel position on resize/scroll when open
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

  // Optional: close dropdown if visible list length changes (e.g., categories load)
  useEffect(() => {
    setOpenIndex(null);
  }, [visibleList.length]);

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
