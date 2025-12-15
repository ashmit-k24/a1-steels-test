"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { decodeEntities } from "@/utils/decodeEntities";
import { useProductsByCategorySlugForNavbar } from "@/providers/useProductsByCategorySlugForNavbar";

// Type for the position of dropdown (from parent)
export type Pos = { left: number; top: number; width: number };

interface DropdownPanelProps {
  pos: Pos;
  slug?: string;
  description?: string;
  onClose: () => void;
}

type NavbarProduct = {
  id: number;
  slug: string;
  title: { rendered: string };
  product_cat_names?: string[];
};

const DropdownPanel: React.FC<DropdownPanelProps> = ({
  pos,
  slug,
  onClose,
}) => {
  const { data, isLoading, error } = useProductsByCategorySlugForNavbar(
    slug || "",
  );

  console.log(data, "data");

  // Group products by first product_cat_names entry
  const grouped = useMemo(() => {
    if (!data) return [] as [string, NavbarProduct[]][];

    const map = new Map<string, NavbarProduct[]>();

    (data as NavbarProduct[]).forEach((item) => {
      const key = item.product_cat_names?.[0] || "Others"; // take only first element
      const existing = map.get(key) ?? [];
      existing.push(item);
      map.set(key, existing);
    });

    // keep insertion order of categories
    return Array.from(map.entries());
  }, [data]);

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
        <div className="w-full md:w-12/12 md:shrink-0 mt-4 md:mt-0 md:pl-8">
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
            // Category heading on top, links horizontally below
            <div className="space-y-5">
              {grouped.map(([category, items]) => (
                <div key={category}>
                  {/* Heading at the top */}
                  <h4 className="text-xs font-semibold text-neutral-500 mb-2">
                    {category}
                  </h4>

                  {/* Links in a horizontal row (wrapping if needed) */}
                  <div className="flex flex-wrap gap-2">
                    {items.map((p) => (
                      <Link
                        key={p.id}
                        href={`/${slug}/${p.slug}`}
                        className="rounded-lg px-3 py-1 text-sm transition-all duration-300 hover:text-theme"
                      >
                        {decodeEntities(p.title?.rendered || "")}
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
