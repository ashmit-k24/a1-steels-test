"use client";
import React from "react";
import { cn } from "@/lib/utils";

/* ============================================================================
   CALCULATOR INPUT + CARD WRAPPERS
============================================================================ */

// Input Wrapper
interface InputWrapperProps {
  children: React.ReactNode;
}

const CalculatorInputWrapper: React.FC<InputWrapperProps> = ({ children }) => {
  return (
    <div className="input_wrapper flex justify-between gap-3 flex-wrap">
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
}

const CalculatorCard: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className="card rounded-[6px] border border-[#D8D8D8] min-h-[90px] bg-[#F9FAFB] p-3">
      <div className="text-sm text-[#6C6C6C] mb-1">{title}</div>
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
        "text-left px-4 py-2 border rounded-md transition-all duration-200",
        active
          ? "bg-[#472E77] text-white border-[#472E77]"
          : "border-gray-300 hover:bg-gray-100",
        className,
      )}
      aria-pressed={active}
    >
      {label}
    </button>
  );
};

// Filter Group Wrapper
interface CalculatorFilterGroupProps {
  children: React.ReactNode;
  className?: string;
}

const CalculatorFilterGroup: React.FC<CalculatorFilterGroupProps> = ({
  children,
  className,
}) => {
  return <div className={cn("flex flex-col gap-3", className)}>{children}</div>;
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
