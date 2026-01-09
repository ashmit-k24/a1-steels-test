"use client";

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import clsx from "clsx";

export interface FilterSelectProps {
  id?: string;
  value?: string;
  placeholder?: string;
  options: string[];
  onChange: (value: string) => void;
  disabled?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
  className?: string;
  label?: string;
  formatOption?: (value: string) => React.ReactNode;
}

const FilterSelect: React.FC<FilterSelectProps> = ({
  id,
  value,
  placeholder = "Select option",
  options,
  onChange,
  disabled = false,
  triggerClassName,
  contentClassName,
  className,
  formatOption,
  label,
}) => {
  if (!options.length) return null;

  return (
    <div className={clsx("relative w-full", className)}>
      {/* ✅ Floating border label */}
      {label && (
        <label
          htmlFor={id}
          className="
            absolute
            left-3
            top-0
            -translate-y-1/2
            z-10
            bg-white
            px-1
            text-xs
            font-medium
            leading-none
            text-theme
            pointer-events-none
          "
        >
          {label}
        </label>
      )}

      <Select value={value ?? ""} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          id={id}
          className={clsx(
            "w-full border border-black rounded-md px-3 pt-6 pb-5",
            triggerClassName,
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent className={contentClassName}>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {formatOption ? formatOption(opt) : opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default FilterSelect;
