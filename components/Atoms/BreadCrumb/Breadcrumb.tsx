// src/components/Atoms/Breadcrumb/Breadcrumb.tsx
"use client";

import Link from "next/link";
import React from "react";

interface BreadcrumbItem {
  label: string;
  href?: string; // optional — if not provided, it's the current page
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <div className="text-[20px] text-black leading-[50px] mb-6 flex flex-wrap items-center gap-1">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-theme transition-all duration-300"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-black">{item.label}</span>
          )}
          {index < items.length - 1 && <span>/</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;
