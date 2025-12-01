"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import {
  ProductCard,
  ProductCardDescription,
  ProductCardTitle,
} from "@/components/Atoms/ProductCard/ProductCards";
import { useRecentPosts } from "@/providers/recentPostsFetching";
import { PageRouteUrls } from "@/constants/urls.contants";
import { IMAGE_URLS } from "@/constants/images.constants";
import { extractParagraphs } from "@/utils/extractParagraph";

interface Post {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  date: string;
  featured_image_url?: string;
}

interface BlogProps {
  category?: number | null;
}

export default function Blog({ category }: BlogProps) {
  const { data: posts, isLoading } = useRecentPosts(4, category) as {
    data?: Post[];
    isLoading: boolean;
  };

  const formattedDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  return (
    <section className="Blog sec_padding !pt-0">
      <div className="container">
        <div className="flex">
          <h2 className="section-title-h2 uppercase">Blogs</h2>
        </div>

        {isLoading ? (
          <div className="flex flex-col md:flex-row gap-8 mt-14 animate-pulse">
            <div className="lg:w-5/12 w-full h-[500px] bg-gray-200 rounded-[20px]" />
            <div className="lg:w-7/12 w-full flex flex-col gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-5">
                  <div className="md:w-4/12 h-[200px] bg-gray-200 rounded-[20px]" />
                  <div className="md:w-8/12 my-auto">
                    <div className="h-6 bg-gray-200 w-3/4 rounded-md mb-3" />
                    <div className="h-4 bg-gray-200 w-1/2 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : posts && posts.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8 mt-14">
            {/* --- Left Column (Main Blog) --- */}
            <div className="lg:w-5/12">
              <ProductCard className="gap-2">
                <Link href={`${PageRouteUrls.BLOG}/${posts[0].slug}`}>
                  <Image
                    src={posts[0].featured_image_url || IMAGE_URLS.PLACEHOLDER}
                    width={1000}
                    height={1000}
                    alt={posts[0].title.rendered}
                    className="mb-6 h-[200px] md:h-[425px] w-full rounded-[20px] object-cover transition-all duration-500 hover:scale-[1.02]"
                  />
                </Link>

                <ProductCardTitle className="text-[20px] md:text-[24px] text-[#0F0F0F] leading-[120%] font-normal line-clamp-2">
                  {posts[0].title.rendered}
                </ProductCardTitle>

                <ProductCardDescription>
                  <p className="text-[#0F0F0F]/70 leading-[150%] line-clamp-3">
                    {extractParagraphs(posts[0].content.rendered)}
                  </p>
                </ProductCardDescription>

                <p className="text-[#0F0F0F]/40 text-[14px] mt-1">
                  {formattedDate(posts[0].date)}
                </p>

                <ThemeButton
                  variant="primary"
                  href={`${PageRouteUrls.BLOG}/${posts[0].slug}`}
                  className="max-w-[130px] mt-4"
                >
                  Read More
                </ThemeButton>
              </ProductCard>
            </div>

            {/* --- Right Column (Remaining Blogs) --- */}
            <div className="lg:w-7/12 flex flex-col gap-6">
              {posts.slice(1).map((post) => (
                <ProductCard key={post.id} className="gap-2">
                  <div className="flex flex-col md:flex-row gap-5">
                    <div className="md:w-4/12">
                      <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                        <Image
                          src={
                            post.featured_image_url || IMAGE_URLS.PLACEHOLDER
                          }
                          width={1000}
                          height={1000}
                          alt={post.title.rendered}
                          className="h-[200px] md:h-[202px] w-full rounded-[20px] object-cover transition-all duration-500 hover:scale-[1.03]"
                        />
                      </Link>
                    </div>

                    <div className="md:w-8/12 my-auto">
                      <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                        <ProductCardTitle className="text-[20px] md:text-[24px] text-[#0F0F0F] leading-[120%] font-normal line-clamp-2">
                          {post.title.rendered}
                        </ProductCardTitle>
                      </Link>

                      <p className="text-[#0F0F0F]/40 text-[14px] mt-2">
                        {formattedDate(post.date)}
                      </p>

                      <ThemeButton
                        href={`${PageRouteUrls.BLOG}/${post.slug}`}
                        variant="primary"
                        className="max-w-[130px] mt-4"
                      >
                        Read More
                      </ThemeButton>
                    </div>
                  </div>
                </ProductCard>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No blogs found at the moment.
          </p>
        )}
      </div>
    </section>
  );
}
