"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  rightSlot?: React.ReactNode;
  helperText?: React.ReactNode;
};

const SelectField = React.forwardRef<HTMLButtonElement, Props>(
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

    const handleChange = (raw: string) => {
      const matched = options.find((o) => String(o.value) === raw);
      const next = matched ? matched.value : raw;
      onValueChange(next);
    };

    const stringValue =
      value === "" || value === null || value === undefined
        ? undefined
        : String(value);

    return (
      <div className={cn("flex flex-col mb-2", className)}>
        <label
          className={cn(
            "text-[14px] xl:text-[16px] font-medium text-black mb-1",
            labelClassName,
          )}
          htmlFor={id}
        >
          {label}
        </label>

        <div className="mt-1 relative flex items-center">
          <Select
            value={stringValue}
            onValueChange={handleChange}
            disabled={disabled}
          >
            <SelectTrigger
              id={id}
              ref={ref}
              className={cn(
                "w-full rounded-lg border border-[#D8D8D8] px-3 !h-[45px] bg-white outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0",
                rightSlot ? "pr-10" : "",
                selectClassName,
              )}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
              {options.map((opt) => (
                <SelectItem
                  key={String(opt.value)}
                  value={String(opt.value)}
                  disabled={opt.disabled}
                >
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {rightSlot ? (
            <div className="pointer-events-none absolute right-2 text-xs text-[#000000]">
              {rightSlot}
            </div>
          ) : null}
        </div>

        {helperText ? (
          <span className="mt-1 text-xs text-[#6C6C6C]">{helperText}</span>
        ) : null}
      </div>
    );
  },
);

SelectField.displayName = "SelectField";
export default SelectField;
