"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  label: React.ReactNode;
  value: string | number;
  disabled?: boolean;
};

type Props = {
  label: string;
  value: string | number;
  onValueChange: (v: string | number) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
  selectClassName?: string;
  /** Optional right adornment (e.g., “mm”) — displayed non-interactive */
  rightSlot?: React.ReactNode;
  /** Optional hint/error text below the control */
  helperText?: React.ReactNode;
};

const SelectField = React.forwardRef<HTMLSelectElement, Props>(
  (
    {
      label,
      value,
      onValueChange,
      options,
      placeholder,
      disabled = false,
      className,
      labelClassName,
      selectClassName,
      rightSlot,
      helperText,
    },
    ref,
  ) => {
    const id = React.useId();

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const raw = e.target.value;
      // Preserve numeric types if the option's value was a number
      const matched = options.find((o) => String(o.value) === raw);
      const next = matched ? matched.value : raw;
      onValueChange(next);
    };

    return (
      <label className={cn("flex flex-col mb-5", className)} htmlFor={id}>
        <span
          className={cn(
            "text-[20px] font-medium text-[#6C6C6C]",
            labelClassName,
          )}
        >
          {label}
        </span>

        <div className="mt-1 relative flex items-center">
          <select
            id={id}
            ref={ref}
            value={String(value)}
            onChange={handleChange}
            disabled={disabled}
            className={cn(
              "w-full rounded-lg border border-[#D8D8D8] h-[40px] px-3 bg-white outline-none focus:ring-0",
              rightSlot ? "pr-10" : "",
              selectClassName,
            )}
          >
            {placeholder ? (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            ) : null}

            {options.map((opt) => (
              <option
                key={String(opt.value)}
                value={String(opt.value)}
                disabled={opt.disabled}
              >
                {opt.label}
              </option>
            ))}
          </select>

          {rightSlot ? (
            <div className="pointer-events-none absolute right-2 text-xs text-[#000000]">
              {rightSlot}
            </div>
          ) : null}
        </div>

        {helperText ? (
          <span className="mt-1 text-xs text-[#6C6C6C]">{helperText}</span>
        ) : null}
      </label>
    );
  },
);

SelectField.displayName = "SelectField";
export default SelectField;
