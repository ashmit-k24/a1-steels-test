"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { PageRouteUrls } from "@/constants/urls.contants";
import { useRecentPosts } from "@/providers/recentPostsFetching";
import { extractParagraphs } from "@/utils/extractParagraph";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import type { NavigationOptions } from "swiper/types";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";

// ---- Local types (remove if you already declare them globally) ----
interface Post {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_image_url?: string;
}

interface RecentPostsProps {
  category?: number | null;
  data?: string;
}
// -------------------------------------------------------------------

const RecentPosts: React.FC<RecentPostsProps> = ({ category }) => {
  const RECENT_POSTS = 12;

  // If your hook already returns <Post[]> as data, you can keep as-is.
  // Otherwise, cast the shape here to keep this component type-safe.
  const { data: posts, isLoading } = useRecentPosts(RECENT_POSTS, category) as {
    data?: Post[];
    isLoading: boolean;
  };

  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  useEffect(() => {
    if (!swiperInstance || !prevRef.current || !nextRef.current) return;

    // Swiper's params.navigation is union-typed; narrow it to NavigationOptions
    const nav = swiperInstance.params.navigation as NavigationOptions;
    nav.prevEl = prevRef.current;
    nav.nextEl = nextRef.current;

    // These methods exist only if the Navigation module is active
    if (
      swiperInstance.navigation &&
      typeof swiperInstance.navigation.init === "function"
    ) {
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  return (
    <section
      className="RecentPosts pt-10 xl:pt-0 md:pt-5 pb-10 lg:pb-30 overflow-hidden"
      suppressHydrationWarning
    >
      <div className="container relative">
        <div className="hidden md:block">
          <button
            ref={prevRef}
            className="w-[60px] h-[60px] shadow-[0px] flex justify-center bg-grey-bg hover:bg-alt-bg duration-500 rounded-[50%] absolute md:right-[120px] xl:right-[150px] top-0 z-10"
            aria-label="Previous"
            type="button"
          >
            <Image
              src={IMAGE_URLS.ArrowRight}
              width={10}
              height={13}
              alt="left arrow"
              className="m-auto rotate-180"
            />
          </button>

          <button
            ref={nextRef}
            className="w-[60px] h-[60px] shadow-[0px] flex justify-center bg-grey-bg hover:bg-alt-bg duration-500 rounded-[50%] absolute md:right-[30px] xl:right-[60px] top-0 z-10"
            aria-label="Next"
            type="button"
          >
            <Image
              src={IMAGE_URLS.ArrowRight}
              width={10}
              height={13}
              alt="right arrow"
              className="m-auto"
            />
          </button>
        </div>
      </div>

      <div className="container">
        <Swiper
          modules={[Navigation, Autoplay, Pagination]}
          spaceBetween={32}
          slidesPerView={1}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={400}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3, pagination: false as const },
          }}
          pagination={{
            clickable: true,
            el: ".swiper-pagination",
          }}
          onSwiper={setSwiperInstance}
          className="recent-posts-slider"
        >
          {isLoading
            ? Array.from({ length: 3 }).map((_, index) => (
                <SwiperSlide key={index}>
                  <div className="card flex flex-col gap-x-2 w-full animate-pulse">
                    <div className="w-full h-[348px] bg-gray-300 rounded-[24px]" />
                    <div className="mt-8 w-3/4 h-6 bg-gray-300 rounded-md" />
                    <div className="mt-3 w-full h-4 bg-gray-300 rounded-md" />
                    <div className="mt-2 w-5/6 h-4 bg-gray-300 rounded-md" />
                  </div>
                </SwiperSlide>
              ))
            : (posts ?? []).map((post: Post) => (
                <SwiperSlide key={post.id} className="group">
                  <div className="card w-full">
                    <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                      <div className="overflow-hidden rounded-[24px] border-1px">
                        <Image
                          src={
                            post.featured_image_url || IMAGE_URLS.PLACEHOLDER
                          }
                          alt={post.title.rendered}
                          width={594}
                          height={348}
                          className="w-[594px] h-[300px] rounded-[24px]  object-cover group-hover:scale-105 transition-all duration-700"
                        />
                      </div>
                    </Link>

                    <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                      <h3 className="mt-8 font-poppins text-[18px] md:text-[24px] font-semibold leading-[27px] md:leading-[33.6px] tracking-[0.02] text-heading-color line-clamp-2">
                        {post.title.rendered}
                      </h3>
                    </Link>

                    <p className="mt-3 text-[16px] text-content-body-text font-poppins leading-[19.6px] md:leading-6 tracking-[0.00em] line-clamp-3">
                      {extractParagraphs(post.content.rendered)}
                    </p>

                    <ThemeButton
                      href={`${PageRouteUrls.BLOG}/${post.slug}`}
                      variant="primary"
                      className="mt-5"
                    >
                      Read More
                    </ThemeButton>
                  </div>
                </SwiperSlide>
              ))}

          <div className="swiper-pagination block md:hidden" />
        </Swiper>
      </div>
    </section>
  );
};

export default RecentPosts;

{
  /* <Link
  href={`${PageRouteUrls.BLOG}/${post.slug}`}
  className="group mt-[27.5px] text-heading-color text-[14px] leading-[16.8px] font-poppins font-semibold items-center flex"
>
  <Image
    src={IMAGE_URLS.ArrowRight}
    width={7}
    height={11}
    alt="arrow-right"
    className="ml-2 group-hover:translate-x-[2px] transition-transform duration-300 ease-in-out"
  />
</Link>; */
}
