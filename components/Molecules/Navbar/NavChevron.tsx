// components/Atoms/NavChevron.tsx
import React from "react";

interface NavChevronProps {
  isActive?: boolean;
  className?: string;
}

export const NavChevron: React.FC<NavChevronProps> = ({
  isActive = false,
  className = "",
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      className={`transition-all duration-500 ${isActive ? "rotate-180" : ""} ${className}`}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0.573929 1.8233C0.475357 1.72473 0.475357 1.56491 0.573929 1.46634L1.46634 0.573929C1.56492 0.475357 1.72473 0.475357 1.8233 0.573929L6.06836 4.81899L10.3134 0.573929C10.4119 0.475357 10.5718 0.475357 10.6704 0.573929L11.5627 1.46634C11.6614 1.56491 11.6614 1.72473 11.5627 1.8233L6.24684 7.13924C6.14827 7.23778 5.98845 7.23778 5.88988 7.13924L0.573929 1.8233Z"
        className={`transition-colors duration-300 ${
          isActive ? "fill-theme" : "fill-white group-hover:fill-theme"
        }`}
      />
    </svg>
  );
};
