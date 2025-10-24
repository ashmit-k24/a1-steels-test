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

const RecentPosts: React.FC<RecentPostsProps> = ({ category, data }) => {
  const RECENT_POSTS = 6;
  const { data: posts, isLoading } = useRecentPosts(RECENT_POSTS, category);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const [swiperInstance, setSwiperInstance] = useState<any>(null);

  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  return (
    <section
      className="RecentPosts pt-10 pb-[160px] md:pb-[180px] md:pt-0 overflow-hidden"
      suppressHydrationWarning
    >
      <div className="container relative">
        <h2 className="section-title-h2  max-w-[607px] pb-10 lg:pb-[84px]">
          {data?.acf?.blog?.heading || "Recent Posts"}
        </h2>

        <div className=" hidden md:block">
          <button
            ref={prevRef}
            className="w-[60px] h-[60px] flex justify-center bg-grey-bg hover:bg-alt-bg duration-500 rounded-[50%] shadow-[0px] absolute md:right-[120px] xl:right-[150px] top-0 z-10"
          >
            <Image
              src={IMAGE_URLS.LEFT_ARROW_CHEVRON_ICON}
              width={9.68}
              height={12.9}
              alt="left arrow"
              className="m-auto"
            />
          </button>

          <button
            ref={nextRef}
            className="w-[60px] h-[60px] flex justify-center bg-grey-bg hover:bg-alt-bg duration-500 rounded-[50%] shadow-[0px] absolute md:right-[30px] xl:right-[60px] top-0 z-10"
          >
            <Image
              src={IMAGE_URLS.RIGHT_ARROW_CHEVRON_ICON}
              width={9.68}
              height={12.9}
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
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={400}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: {
              slidesPerView: 2.4,
              pagination: false,
            },
          }}
          pagination={{
            clickable: true,
            el: ".swiper-pagination",
            // dynamicBullets: true,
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
            : posts?.map((post: Post) => (
                <SwiperSlide key={post.id} className="group">
                  <div className="card w-full ">
                    <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                      {/* changed h-220px into h-174px, will change in futute */}

                      <div className="overflow-hidden rounded-[24px] border-1px">
                        <Image
                          src={
                            post.featured_image_url ||
                            IMAGE_URLS.NO_IMG_PLACEHOLDER
                          }
                          alt={post.title.rendered}
                          width={594}
                          height={348}
                          className="w-[594px] h-[173px] lg:h-[260px] xl:h-[308px] object-cover group-hover:scale-105 transition-all duration-700"
                        />
                      </div>
                    </Link>
                    <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                      <h3 className="mt-8 font-poppins text-[18px] lg:text-[20px] xl:text-[24px] font-semibold lg:leading-[24px] xl:leading-[27px] md:leading-[33.6px] tracking-[0.02] text-heading-color line-clamp-2">
                        {post.title.rendered}
                      </h3>
                    </Link>

                    <p className="mt-3 text-[16px] text-content-body-text font-poppins leading-[19.6px] md:leading-6 tracking-[0.00em] line-clamp-3">
                      {extractParagraphs(post.content.rendered)}
                    </p>

                    <Link
                      href={`${PageRouteUrls.BLOG}/${post.slug}`}
                      className="group mt-[27.5px] text-heading-color text-[14px] leading-[16.8px] font-poppins font-semibold items-center flex"
                    >
                      Read More
                      <Image
                        src={IMAGE_URLS.RIGHT_ARROW_CHEVRON_ICON}
                        width={7}
                        height={11}
                        alt="arrow-right"
                        className="ml-2 group-hover:translate-x-[2px] transition-transform duration-300 ease-in-out"
                      />
                    </Link>
                  </div>
                </SwiperSlide>
              ))}

          <div className="swiper-pagination block md:hidden"></div>
        </Swiper>
      </div>
    </section>
  );
};

export default RecentPosts;
