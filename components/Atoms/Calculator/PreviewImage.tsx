"use client";

import Image from "next/image";
import * as React from "react";
import { cn } from "@/lib/utils";

interface PreviewImageProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
}

const PreviewImage: React.FC<PreviewImageProps> = ({
  src,
  alt = "Preview",
  width = 500,
  height = 355,
  className,
}) => {
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      className={cn(
        "h-[355px] my-6 border rounded-[6px] border-[#D8D8D8] object-cover",
        className,
      )}
    />
  );
};

export default PreviewImage;
