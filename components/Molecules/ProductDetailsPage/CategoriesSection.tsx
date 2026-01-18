"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import { decodeEntities } from "@/utils/decodeEntities";
import { CategoryBlock } from "@/providers/useProductsByCategory";

interface CategoriesSectionProps {
  catBlock?: CategoryBlock;
}

const CategoriesSection: React.FC<CategoriesSectionProps> = ({ catBlock }) => {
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

  const groups = useMemo(() => {
    if (!catBlock?.children) return [];
    return Object.values(catBlock.children);
  }, [catBlock]);

  if (!groups.length) return null;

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
            {groups.map((grp) => {
              const isOpen = openGroups.includes(grp.title);

              return (
                <div key={grp.slug} className="border-b border-black/10">
                  {/* Trigger */}
                  <button
                    type="button"
                    onClick={() => toggleGroup(grp.title)}
                    className="w-full px-5 cursor-pointer py-3 flex items-center justify-between text-left group transition-all duration-500"
                  >
                    <span className="text-[13px] uppercase text-gray-600 group-hover:text-theme transition">
                      {decodeEntities(grp.title)}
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
                      {grp.products?.map((prod) => {
                        const href = catBlock?.slug
                          ? `/${catBlock.slug}/${prod.slug}`
                          : `/${prod.slug}`;
                        const isActive =
                          pathname.endsWith(`/${prod.slug}`) ||
                          pathname.endsWith(prod.slug);

                        return (
                          <Link
                            key={prod.id}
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
                            >
                              {decodeEntities(prod.title)}
                            </span>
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
