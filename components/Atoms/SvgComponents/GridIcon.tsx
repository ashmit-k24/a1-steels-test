import React from "react";

interface GridIconProps {
  size?: number; // width & height
  color?: string; // stroke color
  strokeWidth?: number; // stroke thickness
  className?: string;
}

const GridIcon: React.FC<GridIconProps> = ({
  size = 15,
  color = "currentColor",
  strokeWidth = 1.5,
  className,
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 15 15"
      fill="none"
      className={className}
    >
      <path
        d="M4 10.5H4.01056M7.25813 10.5H7.26219M10.5122 10.5H10.5163M10.5122 7.25H10.5163M4.00813 7.25H4.01219M7.25813 7.25H7.26219M10.5163 4H10.5203M4.01219 4H4.01625M7.26219 4H7.26625M3.1875 0.75H2.375C1.94402 0.75 1.5307 0.921205 1.22595 1.22595C0.921205 1.5307 0.75 1.94402 0.75 2.375V12.125C0.75 12.556 0.921205 12.9693 1.22595 13.274C1.5307 13.5788 1.94402 13.75 2.375 13.75H3.1875M11.3125 0.75H12.125C12.556 0.75 12.9693 0.921205 13.274 1.22595C13.5788 1.5307 13.75 1.94402 13.75 2.375V12.125C13.75 12.556 13.5788 12.9693 13.274 13.274C12.9693 13.5788 12.556 13.75 12.125 13.75H11.3125"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default GridIcon;
