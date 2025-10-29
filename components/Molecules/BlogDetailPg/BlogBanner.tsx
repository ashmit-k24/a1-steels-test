// ...existing code...
import { Skeleton } from "@/components/ui/skeleton";
import { IMAGE_URLS } from "@/constants/images.constants";
import { PageRouteUrls } from "@/constants/urls.contants";
import { convertNameToSlug } from "@/utils/nameToSlug";
import { formatDate } from "@/utils/timeFormat";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BlogBanner: React.FC<BlogBannerProps> = ({ data, isLoading }) => {
  const readingTime = data?.reading_time ?? 0;

  // safe-guard category access to avoid "Cannot read properties of undefined (reading '0')"
  const category = data?.category_details?.[0];
  const categorySlug = category?.category_slug ?? "#";
  const categoryName = category?.category_name ?? "";

  return (
    <section className="BlogBanner detail-pg mt-[96px] lg:mt-30">
      <div className="container">
        {isLoading ? (
          <Skeleton className="w-[60px] h-[20px]" />
        ) : (
          <p className="text-content-body-text mb-3 sm:mb-5 font-medium">
            <Link href={PageRouteUrls.BLOG}>
              Blogs <span className="mx-[2px]">{"/"}</span>
            </Link>
            <Link href={`/blog?category=${categorySlug}`} scroll={false}></Link>
            {data?.title?.rendered}
          </p>
        )}
        {isLoading ? (
          <Skeleton className="w-10/12 h-[70px] md:h-[100px] heading mt-2 md:mt-5 mb-5 md:mb-4" />
        ) : (
          <h1 className="mt-2 md:mt-5 mb-2 font-telegraph font-medium text-[34px] sm:text-[44px] xl:text-[64px] leading-[34.68px] xl:leading-[64px] tracking-[-0.04em] ">
            {data?.title?.rendered}
          </h1>
        )}

        <Image
          src={
            data?.acf?.banner_image ||
            data?.featured_image_url ||
            IMAGE_URLS.PLACEHOLDER
          }
          title={data?.title?.rendered}
          width={1229}
          height={630}
          className="w-full rounded-[20px] mt-11 object-cover h-auto max-h-[600px] border-1px"
          alt={data?.title?.rendered || ""}
        />
      </div>
    </section>
  );
};

export default BlogBanner;
