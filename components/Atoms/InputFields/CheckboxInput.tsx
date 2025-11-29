"use client";

import React, { useId } from "react";
import clsx from "clsx";

interface CheckboxInputProps {
  label: string;
  checked: boolean;
  onChange: () => void;
  className?: string;
  id?: string;
}

const CheckboxInput: React.FC<CheckboxInputProps> = ({
  label,
  checked,
  onChange,
  className,
  id,
}) => {
  const autoId = useId();
  const inputId = id || `chk-${autoId}`;

  return (
    <div className={clsx("py-1", className)}>
      <label
        htmlFor={inputId}
        className="relative flex items-center gap-2 cursor-pointer select-none"
      >
        {/* Hidden but focusable input */}
        <input
          id={inputId}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />

        {/* Visual box */}
        <span
          className={clsx(
            "inline-flex items-center justify-center rounded-[3px] border transition-all duration-200",
            "w-[16.6455px] h-[16.6455px] border-[#BFBFBF] bg-white",
            "peer-checked:bg-theme peer-checked:border-theme",
            "peer-focus-visible:outline peer-focus-visible:outline-offset-2 border border-theme peer-focus-visible:outline-theme",
          )}
        >
          {/* Tick: controlled by `checked` so it always updates */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="10"
            viewBox="0 0 13 10"
            fill="none"
            className={clsx(
              "transition-opacity p-[1px] duration-150",
              checked ? "opacity-100" : "opacity-0",
            )}
            aria-hidden="true"
          >
            <path
              d="M11.4264 0.0267739C9.20272 0.756669 6.36801 2.70871 3.75397 6.05265L2.20931 4.33824C1.97167 4.06666 1.53034 4.06666 1.2927 4.33824L0.155421 5.61132C-0.0652452 5.86593 -0.0482712 6.23937 0.189369 6.46003L3.68607 9.82094C3.97464 10.0925 4.44992 10.0246 4.65361 9.66817C6.52078 6.29029 8.52375 3.77809 11.9186 0.892463C12.326 0.536003 11.9526 -0.142969 11.4264 0.0267739Z"
              fill="white"
            />
          </svg>
        </span>

        <span className="text-sm text-black">{label}</span>
      </label>
    </div>
  );
};

export default CheckboxInput;
