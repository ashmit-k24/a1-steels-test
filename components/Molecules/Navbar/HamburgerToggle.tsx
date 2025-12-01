"use client";

import React from "react";
import { cn } from "@/lib/utils"; // optional helper, remove if not using

interface HamburgerToggleProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

const HamburgerToggle: React.FC<HamburgerToggleProps> = ({
  isOpen,
  onToggle,
  className,
}) => {
  return (
    <button
      aria-label={isOpen ? "Close menu" : "Open menu"}
      onClick={onToggle}
      className={cn(
        "w-10 h-10 flex items-center justify-center rounded-md bg-[#FEDC30] hover:bg-white/5 transition-colors",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 stroke-black stroke-[1]"
        strokeLinecap="round"
      >
        {/* TOP LINE */}
        <line
          x1="4"
          y1="12"
          x2="20"
          y2="12"
          className={`origin-center transition-all duration-200 
            ${isOpen ? "rotate-45 translate-y-0" : "-translate-y-[5px] rotate-0"}
          `}
        />

        {/* BOTTOM LINE */}
        <line
          x1="4"
          y1="12"
          x2="20"
          y2="12"
          className={`origin-center transition-all duration-200
            ${isOpen ? "-rotate-45 translate-y-0" : "translate-y-[5px] rotate-0"}
          `}
        />
      </svg>
    </button>
  );
};

export default HamburgerToggle;
