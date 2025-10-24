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
            <Link
              href={PageRouteUrls.BLOG}
              className="text-primary-dark-pine-green font-bold"
            >
              Blogs <span className="mx-[2px]">{">"}</span>
            </Link>{" "}
            <Link
              href={`/blog?category=${categorySlug}`}
              scroll={false}
              className="text-primary-dark-pine-green font-bold"
            >
              {categoryName} <span className="mx-[2px]">{">"}</span>
            </Link>{" "}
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

        {isLoading ? (
          <Skeleton className="w-8/12 md:w-4/12 mb-20 h-[70px] heading mt-6 md:mt-[41px]" />
        ) : (
          <div className="flex mt-6 md:mt-[41px]">
            <div className="w-auto">
              <Image
                src={data?.author_profile_image || "/img/Avatar-PNG-Image.png"}
                width={53}
                height={53}
                alt={data?.author_name || ""}
                className="w-[53px] h-[53px] object-cover rounded-[50%] border-1px"
              />
            </div>
            <div className="w-auto details pl-3.5 ">
              <div className="flex gap-x-2">
                <h4 className="font-poppins font-medium text-[18px] leading-[27px] tracking-[-0.01em] text-heading-color">
                  By{" "}
                  <Link
                    href={`/blog/author/${convertNameToSlug(
                      data?.author_name || "#",
                    )}`}
                  >
                    {data?.author_name}
                  </Link>
                </h4>

                {data?.author_designation && (
                  <p className="font-poppins font-medium text-[18px] leading-[28.8px] tracking-[0.01em] text-[#335156]">
                    | {data?.author_designation}
                  </p>
                )}
              </div>
              <div className="flex mt-[2px]">
                <h5 className="font-poppins font-semibold text-[14px] leading-[19.6px] tracking-[0.01em] text-content-body-text">
                  {formatDate(data?.date)}
                </h5>
                <span className="dot-icon font-poppins font-semibold text-[14px] leading-[19.6px] tracking-[0.01em] text-content-body-text">
                  {readingTime} mins read
                </span>
              </div>
            </div>
          </div>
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
