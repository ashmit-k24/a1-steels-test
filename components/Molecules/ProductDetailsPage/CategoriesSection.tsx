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

type Grouped = {
  groupName: string;
  items: CategoryItem[];
};

const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  categoriesData,
}) => {
  const pathname = usePathname();

  // 🔑 MAX 2 OPEN GROUPS
  const [openGroups, setOpenGroups] = useState<string[]>([]);

  const toggleGroup = (groupName: string) => {
    setOpenGroups((prev) => {
      if (prev.includes(groupName)) {
        return prev.filter((g) => g !== groupName);
      }

      if (prev.length === 2) {
        return [prev[1], groupName]; // close oldest
      }

      return [...prev, groupName];
    });
  };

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
    <div className="w-full lg:w-3/12">
      <div className="lg:sticky lg:top-7">
        <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
          {/* Header */}
          <div className="px-5 py-4 bg-[#F5F5F5] border-b border-black/10">
            <h2 className="text-[18px] font-semibold uppercase">Categories</h2>
          </div>

          {/* Accordion list */}
          <div
            className="max-h-[500px] overflow-y-auto bg-[#F5F5F5]"
            data-lenis-prevent
          >
            {grouped.map((grp) => {
              const isOpen = openGroups.includes(grp.groupName);

              return (
                <div key={grp.groupName} className="border-b border-black/10">
                  {/* Trigger */}
                  <button
                    type="button"
                    onClick={() => toggleGroup(grp.groupName)}
                    className="w-full px-5 cursor-pointer py-3 flex items-center justify-between text-left group transition-all duration-500"
                  >
                    <span className="text-[13px] uppercase text-gray-600 group-hover:text-theme transition">
                      {grp.groupName}
                    </span>

                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-500 ${
                        isOpen ? "rotate-180 text-theme" : ""
                      }`}
                    />
                  </button>

                  {/* Body */}
                  <div
                    className={`
                      overflow-hidden
                      transition-[max-height,opacity]
                      duration-500
                      ease-in-out
                      ${isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}
                    `}
                  >
                    <div className="px-3 pb-3 space-y-1">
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

                            <span
                              className={`text-[14px] ${
                                isActive
                                  ? "text-theme font-medium"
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesSection;
