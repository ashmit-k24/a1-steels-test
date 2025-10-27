"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import { PageRouteUrls } from "@/constants/urls.contants";
import { extractParagraphs } from "@/utils/extractParagraph";

type Post = {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_image_url?: string;
};

interface BlogCardProps {
  data?: Post[];
  isLoading: boolean;
}

function usePerPage() {
  const [perPage, setPerPage] = useState(1);

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w >= 1024) setPerPage(12);
      else if (w >= 640) setPerPage(2);
      else setPerPage(1);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  return perPage;
}

export default function BlogCard({ data = [], isLoading }: BlogCardProps) {
  const perPage = usePerPage();
  const [page, setPage] = useState(0);
  useEffect(() => {
    setPage((p) =>
      Math.min(p, Math.max(0, Math.ceil((data?.length ?? 0) / perPage) - 1)),
    );
  }, [perPage, data?.length]);

  const visible = useMemo(() => {
    const start = page * perPage;
    return (data ?? []).slice(start, start + perPage);
  }, [data, page, perPage]);

  return (
    <section
      className="RecentPosts sec_padding overflow-hidden"
      suppressHydrationWarning
    >
      <div className="container">
        {/* Loading skeletons */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: perPage }).map((_, i) => (
              <div
                key={i}
                className="card flex flex-col gap-x-2 w-full animate-pulse"
              >
                <div className="w-full h-[300px] bg-gray-300 rounded-[24px]" />
                <div className="mt-8 w-3/4 h-6 bg-gray-300 rounded-md" />
                <div className="mt-3 w-full h-4 bg-gray-300 rounded-md" />
                <div className="mt-2 w-5/6 h-4 bg-gray-300 rounded-md" />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-[40px] md:gap-y-[80px]">
              {visible.map((post) => (
                <article key={post.id} className="card w-full group">
                  <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                    <div className="overflow-hidden rounded-[24px] border-1px">
                      <Image
                        src={post.featured_image_url || IMAGE_URLS.PLACEHOLDER}
                        alt={post.title.rendered}
                        width={594}
                        height={348}
                        className="w-full h-[300px] rounded-[24px] object-cover group-hover:scale-105 transition-all duration-700"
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
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
