"use client";
import React from "react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* ============================================================================
   CALCULATOR INPUT + CARD WRAPPERS
============================================================================ */

// Input Wrapper
interface InputWrapperProps {
  children: React.ReactNode;
}

const CalculatorInputWrapper: React.FC<InputWrapperProps> = ({ children }) => {
  return (
    <div className="input_wrapper flex flex-col justify-between gap-2 flex-wrap">
      {children}
    </div>
  );
};

// Card Wrapper
interface CardWrapperProps {
  children: React.ReactNode;
}

const CalculatorCardWrapper: React.FC<CardWrapperProps> = ({ children }) => {
  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
  );
};

// Card
interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const CalculatorCard: React.FC<CardProps> = ({
  title,
  children,
  className,
}) => {
  return (
    <div className={cn("card ", className)}>
      <div className="text-[14px] xl:text-[16px] pb-1 font-medium border-b text-black mb-1">
        {title}
      </div>
      {children}
    </div>
  );
};

/* ============================================================================
   CALCULATOR FILTER BUTTONS
============================================================================ */

// Filter Button
interface CalculatorFilterButtonProps {
  label: string;
  value: string;
  active?: boolean;
  onSelect?: (value: string) => void;
  className?: string;
}

const CalculatorFilterButton: React.FC<CalculatorFilterButtonProps> = ({
  label,
  value,
  active = false,
  onSelect,
  className,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(value)}
      className={cn(
        "text-left px-3 rounded-md cursor-pointer text-sm font-medium transition-all duration-500",
        active
          ? "bg-[#0079560F] py-2 border text-[#007956] border-[#007956]"
          : "",
        className,
      )}
      aria-pressed={active}
    >
      {label}
    </button>
  );
};

// Filter Group Wrapper
interface CalculatorOption {
  label: string;
  value: string;
}

interface CalculatorFilterGroupProps {
  children: React.ReactNode;
  className?: string;

  /** For mobile select */
  options?: CalculatorOption[];
  selectedValue?: string;
  onValueChange?: (value: string) => void;
}

const CalculatorFilterGroup: React.FC<CalculatorFilterGroupProps> = ({
  children,
  className,
  options,
  selectedValue,
  onValueChange,
}) => {
  return (
    <>
      {/* Mobile: Shadcn Select */}
      {options && onValueChange && (
        <div className="md:hidden mb-3">
          <Select value={selectedValue} onValueChange={onValueChange}>
            <SelectTrigger className="w-full px-3 !h-[50px] rounded-full border-[#D8D8D8]">
              <SelectValue placeholder="Select product" />
            </SelectTrigger>
            <SelectContent className="border-[0px]">
              {options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Desktop: existing button list */}
      <div
        className={cn(
          "hidden md:flex flex-col gap-3 transition-all duration-500",
          className,
        )}
      >
        {children}
      </div>
    </>
  );
};

/* ============================================================================
   EXPORTS
============================================================================ */

export {
  CalculatorInputWrapper,
  CalculatorCardWrapper,
  CalculatorCard,
  CalculatorFilterButton,
  CalculatorFilterGroup,
};
