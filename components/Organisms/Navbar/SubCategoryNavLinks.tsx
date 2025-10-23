"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import { decodeEntities } from "@/utils/decodeEntities";

type Pos = { left: number; top: number; width: number };

const GUTTER_VW = 7;
const PANEL_MAX_W = 934;
const GAP_Y = 6;

type NavLink = { title: string; url: string };
type WPImage = { url: string; title: string; alt: string };

type SubCategoryNavLinksBlock = {
  link: NavLink;
  image: WPImage;
  description: string;
  navlinks: Array<{ navlink: NavLink }>;
};

type BottomNavbarItem = { sub_category_navlinks: SubCategoryNavLinksBlock };

interface SubCategoryNavLinksProps {
  data?: BottomNavbarItem[];
}

type MappedItem = {
  label: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  descriptionHtml: string;
  links: Array<{ label: string; href: string }>;
};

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

const SubCategoryNavLinks: React.FC<SubCategoryNavLinksProps> = ({ data }) => {
  const items: MappedItem[] = useMemo(() => {
    const source = Array.isArray(data) ? data : [];
    const blocks: SubCategoryNavLinksBlock[] = source.map(
      (entry) => entry.sub_category_navlinks,
    );

    return blocks.map((block) => ({
      label: decodeEntities(block.link.title ?? ""),
      href: block.link.url || "#",
      imageUrl: block.image.url || "",
      imageAlt: decodeEntities(block.image.alt || block.link.title || ""),
      descriptionHtml: block.description || "",
      links: block.navlinks.map((n) => ({
        label: decodeEntities(n.navlink.title ?? ""),
        href: n.navlink.url || "#",
      })),
    }));
  }, [data]);

  const hasData = items.length > 0;

  const triggerRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [pos, setPos] = useState<Pos | null>(null);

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

  const list: Array<{ label: string; href: string }> = hasData
    ? items.map((i) => ({ label: i.label, href: i.href }))
    : FALLBACK;

  return (
    <>
      <ul className="sub-category-nav-links flex justify-center gap-6 whitespace-nowrap">
        {list.map((cat, idx) => (
          <li
            key={`${cat.label}-${idx}`}
            className="relative"
            onMouseEnter={
              hasData
                ? () => {
                    setOpenIndex(idx);
                    computePosition(idx);
                  }
                : undefined
            }
            onFocus={
              hasData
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
              href={cat.href || "#"}
              className="text-white flex items-center gap-1.5 py-2"
            >
              {cat.label}
              <Image
                src={IMAGE_URLS.ARROW_DOWN}
                width={12}
                height={7}
                alt="arrow down"
                className={`transition-transform duration-200 ${
                  hasData && openIndex === idx ? "rotate-180" : ""
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>

      {hasData && openIndex !== null && pos && items[openIndex] && (
        <div
          key={openIndex}
          onMouseLeave={() => setOpenIndex(null)}
          onBlur={() => setOpenIndex(null)}
          style={{
            position: "fixed",
            left: `${pos.left}px`,
            top: `${pos.top + 2}px`,
            width: `${pos.width}px`,
            zIndex: 60,
            animation: "fadeUp 0.35s ease-out forwards",
            willChange: "transform, opacity",
          }}
          className="bg-white shadow-2xl border border-neutral-200 rounded-b-md"
        >
          <div className="px-4 sm:px-6 lg:px-8 py-6 md:flex md:items-start md:gap-0">
            <div className="hidden md:block max-w-full md:max-w-[304px] md:shrink-0 pr-12 border-r border-neutral-300">
              {items[openIndex].imageUrl && (
                <div className="relative w-full overflow-hidden">
                  <Image
                    src={items[openIndex].imageUrl || IMAGE_URLS.PLACEHOLDER}
                    alt={items[openIndex].imageAlt}
                    width={304}
                    height={158}
                    className="object-cover w-[304px] h-[158px] rounded-[6px]"
                  />
                </div>
              )}
              {items[openIndex].descriptionHtml && (
                <div
                  className="prose mt-5 text-black text-[16px] font-medium"
                  dangerouslySetInnerHTML={{
                    __html: items[openIndex].descriptionHtml,
                  }}
                />
              )}
            </div>
            <div className="w-full md:w-7/12 md:shrink-0 mt-4 md:mt-0 md:pl-8">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-2 gap-y-1">
                {items[openIndex].links.map((l, i) =>
                  l.label ? (
                    <Link
                      key={`${l.label}-${i}`}
                      href={l.href || "#"}
                      className="block rounded-lg px-3 transition-all duration-500 py-1 hover:text-theme"
                    >
                      {l.label}
                    </Link>
                  ) : null,
                )}
              </div>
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
      )}
    </>
  );
};

export default SubCategoryNavLinks;
