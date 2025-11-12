"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type NumberFieldValue = number | "";

type Props = {
  label: string;
  value: NumberFieldValue;
  onValueChange: (v: NumberFieldValue) => void;
  placeholder?: string;
  min?: number;
  step?: number;
  inputMode?: "decimal" | "numeric";
  integerOnly?: boolean;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  rightSlot?: React.ReactNode;
};

const NumberField = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      label,
      value,
      onValueChange,
      placeholder,
      min = 0,
      step,
      inputMode = "decimal",
      integerOnly = false,
      disabled = false,
      className,
      labelClassName,
      inputClassName,
      rightSlot,
    },
    ref,
  ) => {
    const id = React.useId();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;

      if (raw.trim() === "") return onValueChange("");

      const num = Number(raw);
      if (Number.isNaN(num)) return;

      if (num < min) return;

      if (integerOnly && !Number.isInteger(num)) return;

      onValueChange(num);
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
          <input
            id={id}
            ref={ref}
            type="number"
            inputMode={inputMode}
            min={min}
            step={step}
            placeholder={placeholder}
            value={value}
            onChange={handleChange}
            disabled={disabled}
            className={cn(
              "w-full max-w-[100px] rounded-lg border border-[#D8D8D8] py-1 px-1 outline-none focus:ring-0",
              rightSlot ? "pr-1" : "",
              inputClassName,
            )}
          />
          {rightSlot ? (
            <div className="pointer-events-none relative left-1 text-xs text-[#000000]">
              {rightSlot}
            </div>
          ) : null}
        </div>
      </label>
    );
  },
);

NumberField.displayName = "NumberField";
export default NumberField;
