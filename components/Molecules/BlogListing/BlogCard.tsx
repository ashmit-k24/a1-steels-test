"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type PostsQueryData, usePosts } from "@/providers/blogDataFetching";
import { IMAGE_URLS } from "@/constants/images.constants";
import { PageRouteUrls } from "@/constants/urls.contants";
import { extractParagraphs } from "@/utils/extractParagraph";
import { formatDate } from "@/utils/timeFormat";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";

const PER_PAGE = 6;

interface BlogCardProps {
  initialPage?: number;
  initialData?: PostsQueryData;
}

export default function BlogCard({
  initialPage = 1,
  initialData,
}: BlogCardProps) {
  const router = useRouter();
  const pathname = usePathname();

  const page = Math.max(1, initialPage);
  const offset = (page - 1) * PER_PAGE;
  const hasServerData = Boolean(initialData);

  const { data, isLoading, isFetching, error } = usePosts(
    page,
    PER_PAGE,
    offset,
    {
      enabled: !hasServerData,
      initialData,
    },
  );

  //  Extract posts
  const rows = useMemo(() => {
    const raw = data?.data;
    return Array.isArray(raw) ? raw : [];
  }, [data?.data]);

  //  Extract total pages dynamically from headers
  const totalPages = useMemo(() => {
    const headers = data?.headers;
    const total = headers?.["x-wp-totalpages"] || 1;
    return Number(total) || 1;
  }, [data?.headers]);

  // Pagination range builder
  const pageNumbers = useMemo(() => {
    const pages: (number | "...")[] = [];
    const add = (n: number | "...") => pages.push(n);
    const range = 2;
    const start = Math.max(1, page - range);
    const end = Math.min(totalPages, page + range);
    if (start > 1) {
      add(1);
      if (start > 2) add("...");
    }
    for (let i = start; i <= end; i++) add(i);
    if (end < totalPages) {
      if (end < totalPages - 1) add("...");
      add(totalPages);
    }
    return pages;
  }, [page, totalPages]);

  const jumpToPage = (nextPage: number) => {
    const np = Math.min(Math.max(1, nextPage), totalPages);
    const params = new URLSearchParams();
    if (np > 1) params.set("page", String(np));
    else params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
    document.querySelector(".BlogCard")?.scrollIntoView({ behavior: "smooth" });
  };

  if (error)
    return (
      <div className="p-6 text-center text-red-400 bg-red-500/10 rounded-md">
        {error instanceof Error ? error.message : "Failed to load posts"}
      </div>
    );

  const loading = isLoading || isFetching;

  return (
    <section className="BlogCard sec_padding overflow-hidden">
      <div className="container">
        <h2 className="section-title-h2 mb-10">All Blogs</h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: PER_PAGE }).map((_, i) => (
              <div
                key={i}
                className="h-[380px] rounded-[20px] bg-gray-300/20 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 xl:gap-x-8 gap-y-12 md:gap-y-20">
              {rows.map((post) => (
                <article key={post.id} className="group relative">
                  <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                    <div className="overflow-hidden rounded-[20px]">
                      <Image
                        src={post.featured_image_url || IMAGE_URLS.PLACEHOLDER}
                        alt={post.title?.rendered || "Blog image"}
                        width={594}
                        height={348}
                        className="w-full xl:h-[300px] object-cover transition-transform duration-700 group-hover:scale-105 rounded-[20px]"
                      />
                    </div>
                  </Link>

                  <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                    <h3 className="mt-6 text-[20px] xl:text-[24px] font-semibold text-heading-color line-clamp-2 leading-[130%]">
                      {post.title?.rendered}
                    </h3>
                  </Link>

                  <p className="mt-2 text-[16px] text-content-body-text line-clamp-3">
                    {extractParagraphs(post.content?.rendered || "")}
                  </p>

                  {post.date && (
                    <span className="absolute top-2 left-2 bg-[#E5383B] text-white text-xs px-3 py-1 rounded-full">
                      {formatDate(post.date)}
                    </span>
                  )}
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => jumpToPage(page - 1)}
                        className={
                          page === 1 ? "opacity-50 pointer-events-none" : ""
                        }
                      />
                    </PaginationItem>

                    {pageNumbers.map((n, i) =>
                      n === "..." ? (
                        <PaginationItem key={`dots-${i}`}>
                          <PaginationEllipsis />
                        </PaginationItem>
                      ) : (
                        <PaginationItem key={n} className="mx-1">
                          <PaginationLink
                            isActive={n === page}
                            onClick={() => jumpToPage(n as number)}
                          >
                            {n}
                          </PaginationLink>
                        </PaginationItem>
                      ),
                    )}

                    <PaginationItem>
                      <PaginationNext
                        onClick={() => jumpToPage(page + 1)}
                        className={
                          page >= totalPages
                            ? "opacity-50 pointer-events-none"
                            : ""
                        }
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
