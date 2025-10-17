import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import { categories } from "./SubCategoryNavLinks.data";

type Pos = { left: number; top: number; width: number };

const GUTTER_VW = 7; // 10vw margin on both sides
const PANEL_MAX_W = 934; // optional hard max for content
const GAP_Y = 6; // gap below trigger

const SubCategoryNavLinks = () => {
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

  return (
    <>
      <ul className="sub-category-nav-links flex justify-center gap-6 whitespace-nowrap">
        {categories.map((cat, idx) => (
          <li
            key={idx}
            className="relative"
            onMouseEnter={() => {
              setOpenIndex(idx);
              computePosition(idx);
            }}
            onFocus={() => {
              setOpenIndex(idx);
              computePosition(idx);
            }}
          >
            <Link
              ref={(el: HTMLAnchorElement | null) => {
                triggerRefs.current[idx] = el;
              }}
              href={cat.href}
              className="text-white flex items-center gap-1.5 py-2"
            >
              {cat.label}
              <Image
                src={IMAGE_URLS.ARROW_DOWN}
                width={12}
                height={7}
                alt="arrow down"
                className={`transition-transform duration-200 ${
                  openIndex === idx ? "rotate-180" : ""
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>

      {/* Fixed dropdown panel with fade-up keyframes */}
      {openIndex !== null && pos && (
        <div
          key={openIndex} // re-trigger animation when index changes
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
            {/* Image column */}
            <div className="hidden md:block max-w-full md:max-w-[304px] md:shrink-0 pr-12 border-r border-neutral-300">
              {categories[openIndex].image?.src && (
                <div className="relative w-full overflow-hidden">
                  <Image
                    src={
                      "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/navbar-img.webp"
                    }
                    alt={
                      categories[openIndex].image.alt ||
                      categories[openIndex].label
                    }
                    width={304}
                    height={158}
                    className="object-cover w-[304px] h-[158px] rounded-[6px]"
                  />
                </div>
              )}

              <p className="description text-black text-[16px] font-medium mt-5">
                {categories[openIndex].description ?? ""}
              </p>
            </div>

            {/* Links column */}
            <div className="w-full md:w-7/12 md:shrink-0 mt-4 md:mt-0 md:pl-8">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-2 gap-y-1">
                {categories[openIndex].links.map((l, i) => (
                  <Link
                    key={i}
                    href={l.href}
                    className="block rounded-lg px-3 transition-all duration-500 py-1 hover:text-theme"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Inline keyframes */}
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
