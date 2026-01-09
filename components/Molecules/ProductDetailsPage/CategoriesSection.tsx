"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

interface CategoryItem {
  id: number;
  slug: string;
  title: { rendered: string };
  product_cat_names?: string[];
}

interface CategoriesSectionProps {
  categoriesData?: CategoryItem[];
}

type Grouped = { groupName: string; items: CategoryItem[] };

const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  categoriesData,
}) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  const basePath = useMemo(
    () => pathname.split("/").slice(0, -1).join("/"),
    [pathname],
  );

  const grouped = useMemo<Grouped[]>(() => {
    if (!categoriesData?.length) return [];

    const map = new Map<string, CategoryItem[]>();

    categoriesData.forEach((item) => {
      const group = item.product_cat_names?.[0] ?? "Other";
      if (!map.has(group)) map.set(group, []);
      map.get(group)!.push(item);
    });

    return Array.from(map.entries()).map(([groupName, items]) => ({
      groupName,
      items,
    }));
  }, [categoriesData]);

  if (!categoriesData?.length) return null;

  return (
    <div className="w-full md:w-3/12">
      {/* 🔑 STICKY WRAPPER */}
      <div className="sticky top-10">
        {/* Card */}
        <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
          {/* Header (fixed) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="w-full px-5 py-4 flex items-center justify-between bg-[#F5F5F5]"
          >
            <h2 className="text-[18px] font-semibold uppercase">Categories</h2>
            <ChevronDown
              className={`h-5 w-5 transition-transform ${
                open ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>

          {/* Scrollable list ONLY */}
          {open && (
            <div
              className="
                max-h-[500px]
                overflow-y-auto
                bg-[#F5F5F5]
                border-t border-black/10
              "
              data-lenis-prevent
            >
              <div className="py-2">
                {grouped.map((grp, gi) => (
                  <div key={grp.groupName}>
                    {gi !== 0 && (
                      <div className="my-2 border-t border-black/10" />
                    )}

                    {/* Group title */}
                    <div className="px-5 py-1 text-[12px] text-gray-500 uppercase">
                      {grp.groupName}
                    </div>

                    <div className="px-3">
                      {grp.items.map((cat) => {
                        const href = `${basePath}/${cat.slug}`;
                        const isActive =
                          pathname.endsWith(`/${cat.slug}`) ||
                          pathname.endsWith(cat.slug);

                        return (
                          <Link
                            key={cat.id}
                            href={href}
                            className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-black/5 transition"
                          >
                            {/* Radio */}
                            <span
                              className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                                isActive ? "border-theme" : "border-black/20"
                              }`}
                            >
                              <span
                                className={`h-2.5 w-2.5 rounded-full ${
                                  isActive ? "bg-theme" : ""
                                }`}
                              />
                            </span>

                            {/* Label */}
                            <span
                              className={`text-[14px] ${
                                isActive
                                  ? "text-thbg-theme font-medium"
                                  : "text-black/80"
                              }`}
                              dangerouslySetInnerHTML={{
                                __html: cat.title.rendered,
                              }}
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="h-2" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoriesSection;
