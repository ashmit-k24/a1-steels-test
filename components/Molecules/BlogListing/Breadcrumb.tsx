"use client";

import Link from "next/link";
import React from "react";

export interface CrumbItem {
  label: string;
  href?: string; // if omitted, renders as plain text (current page)
  scroll?: boolean;
}

interface BreadcrumbProps {
  items: CrumbItem[];
  className?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, className }) => {
  if (!items?.length) return null;

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <p className="text-content-body-text mb-3 sm:mb-5 font-normal">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const sep = !isLast ? <span className="mx-[2px]">/</span> : null;

          return (
            <span key={`${item.label}-${idx}`}>
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  scroll={item.scroll}
                  className={idx === 0 ? "text-primary-dark-pine-green" : ""}
                >
                  {item.label} {sep}
                </Link>
              ) : (
                <>
                  <span
                    className={isLast ? "" : "text-primary-dark-pine-green"}
                  >
                    {item.label}
                  </span>
                  {!isLast && sep}
                </>
              )}
            </span>
          );
        })}
      </p>
    </nav>
  );
};

export default Breadcrumb;
