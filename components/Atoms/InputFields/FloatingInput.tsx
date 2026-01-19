"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import clsx from "clsx";

interface FloatingInputProps {
  id?: string;
  label: string;
  value?: number | "";
  onChange: (value: number | "") => void;
  min?: number;
  max?: number;
  className?: string;
}

const FloatingInput: React.FC<FloatingInputProps> = ({
  id,
  label,
  value,
  onChange,
  min,
  max,
  className,
}) => {
  return (
    <div className={clsx("relative w-full", className)}>
      {/* Floating label */}
      <label
        htmlFor={id}
        className="
          absolute
          left-3
          -top-2
          bg-white
          px-1
          text-xs
          font-medium
          text-theme
          z-10
          pointer-events-none
        "
      >
        {label}
      </label>

      <Input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          onChange(v === "" ? "" : Number(v));
        }}
        className="
          w-full
           py-5
          px-3
          h-10
          border
          border-black
          rounded-md
        "
      />
    </div>
  );
};

export default FloatingInput;
