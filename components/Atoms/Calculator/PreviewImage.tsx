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
    <div className="my-6 ">
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        className={cn("h-auto  object-contain", className)}
      />
    </div>
  );
};

export default PreviewImage;
