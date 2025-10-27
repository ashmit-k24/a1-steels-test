"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IMAGE_URLS } from "@/constants/images.constants";
import { PageRouteUrls } from "@/constants/urls.contants";
import { extractParagraphs } from "@/utils/extractParagraph";
import { formatDate } from "@/utils/timeFormat";
// shadcn/ui pagination
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";

type Post = {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_image_url?: string;
  date?: string;
  author_name?: string;
};

type WPFeaturedMedia = { source_url?: string };
type WPAuthor = { name?: string };
type WPPostRaw = {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  date?: string;
  jetpack_featured_media_url?: string;
  _embedded?: {
    "wp:featuredmedia"?: WPFeaturedMedia[];
    author?: WPAuthor[];
  };
};

interface BlogCardProps {
  data?: Post[];
  isLoading?: boolean;
  wpBaseUrl?: string;
}

function mapWpToPost(p: WPPostRaw): Post {
  const media =
    p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    p.jetpack_featured_media_url ||
    "";
  const author = p._embedded?.author?.[0]?.name || "";
  return {
    id: p.id,
    slug: p.slug,
    title: { rendered: p.title?.rendered ?? "" },
    content: { rendered: p.content?.rendered ?? "" },
    featured_image_url: media,
    date: p.date,
    author_name: author,
  };
}

async function fetchAllWpPosts(
  baseUrl: string,
  perPage = 100,
): Promise<WPPostRaw[]> {
  const first = await fetch(
    `${baseUrl}/wp-json/wp/v2/posts?per_page=${perPage}&_embed`,
    { next: { revalidate: 0 } },
  );
  if (!first.ok) throw new Error(`WP fetch failed: ${first.status}`);

  const totalPages = Number(first.headers.get("X-WP-TotalPages") || "1");
  const firstPageData = (await first.json()) as unknown as WPPostRaw[];

  if (totalPages <= 1) return firstPageData;

  const restArrays = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, i) =>
      fetch(
        `${baseUrl}/wp-json/wp/v2/posts?page=${
          i + 2
        }&per_page=${perPage}&_embed`,
        { next: { revalidate: 0 } },
      ).then(async (r) => {
        if (!r.ok)
          throw new Error(`WP fetch failed page ${i + 2}: ${r.status}`);
        return (await r.json()) as unknown as WPPostRaw[];
      }),
    ),
  );

  return [firstPageData, ...restArrays].flat();
}

function useAllWpPosts(wpBaseUrl?: string) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const run = async () => {
      try {
        setLoading(true);
        setErr(null);
        if (!wpBaseUrl) throw new Error("");
        const raw = await fetchAllWpPosts(wpBaseUrl);
        const mapped = raw.map(mapWpToPost);
        if (alive) setPosts(mapped);
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Failed to load posts";
        if (alive) setErr(msg);
      } finally {
        if (alive) setLoading(false);
      }
    };
    run();
    return () => {
      alive = false;
    };
  }, [wpBaseUrl]);

  return { posts, loading, err };
}

function usePerPage() {
  const [perPage, setPerPage] = useState<number>(1);
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w >= 1024) setPerPage(6);
      else if (w >= 640) setPerPage(2);
      else setPerPage(1);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);
  return perPage;
}

function getPageNumbers(current: number, total: number) {
  const pages: (number | "...")[] = [];
  const add = (n: number | "...") => pages.push(n);

  const windowSize = 2;
  const start = Math.max(1, current - windowSize);
  const end = Math.min(total, current + windowSize);

  if (start > 1) {
    add(1);
    if (start > 2) add("...");
  }
  for (let i = start; i <= end; i++) add(i);
  if (end < total) {
    if (end < total - 1) add("...");
    add(total);
  }

  return pages;
}

const BlogCard: React.FC<BlogCardProps> = ({ data, isLoading, wpBaseUrl }) => {
  // If external data is provided, use it. Otherwise, self-fetch from WP.
  const { posts, loading, err } = useAllWpPosts(
    data && data.length ? undefined : wpBaseUrl,
  );
  const effectiveData: Post[] = data && data.length ? data : posts;
  const effectiveLoading = typeof isLoading === "boolean" ? isLoading : loading;

  const perPage = usePerPage();
  const [page, setPage] = useState<number>(0);

  useEffect(() => {
    setPage((p) =>
      Math.min(
        p,
        Math.max(0, Math.ceil((effectiveData?.length ?? 0) / perPage) - 1),
      ),
    );
  }, [perPage, effectiveData?.length]);

  const totalPages = Math.max(
    1,
    Math.ceil((effectiveData?.length ?? 0) / perPage),
  );
  const currentPage1 = page + 1;
  const pageNumbers = getPageNumbers(currentPage1, totalPages);

  const visible = useMemo(() => {
    const start = page * perPage;
    return (effectiveData ?? []).slice(start, start + perPage);
  }, [effectiveData, page, perPage]);

  return (
    <section
      className="RecentPosts sec_padding overflow-hidden"
      suppressHydrationWarning
    >
      <div className="container">
        {!!err && (
          <div className="mb-6 rounded-md bg-red-500/10 border border-red-500/30 p-4 text-red-200">
            {err}
          </div>
        )}

        <h2 className="section-title-h2 mb-10">All Blogs</h2>

        {effectiveLoading ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: perPage }).map((_, i) => (
              <div
                key={i}
                className="card flex flex-col gap-x-2 w-full animate-pulse"
              >
                <div className="w-full h-[300px] bg-gray-300/20 rounded-[24px]" />
                <div className="mt-8 w-3/4 h-6 bg-gray-300/20 rounded-md" />
                <div className="mt-3 w-full h-4 bg-gray-300/20 rounded-md" />
                <div className="mt-2 w-5/6 h-4 bg-gray-300/20 rounded-md" />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-[40px] md:gap-y-[80px]">
              {visible.map((post) => (
                <article key={post.id} className="card w-full group relative">
                  <Link href={`${PageRouteUrls.BLOG}/${post.slug}`}>
                    <div className="overflow-hidden rounded-[20px] border-1px">
                      <Image
                        src={post.featured_image_url || IMAGE_URLS.PLACEHOLDER}
                        alt={post.title.rendered}
                        width={594}
                        height={348}
                        className="w-full h-[300px] rounded-[20px] object-cover group-hover:scale-105 transition-all duration-700"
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

                  {post.date && (
                    <div className="flex items-center gap-2 text-xs text-white bg-[#E5383B] py-1 px-3 rounded-[50px] absolute top-2 left-2">
                      <p>{formatDate(post.date)}</p>
                    </div>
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
                        aria-label="Previous"
                        onClick={() => {
                          setPage((p) => Math.max(0, p - 1));
                          document
                            .querySelector(".RecentPosts")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={
                          page === 0
                            ? "pointer-events-none opacity-50"
                            : "cursor-pointer"
                        }
                      />
                    </PaginationItem>

                    {pageNumbers.map((n, idx) =>
                      n === "..." ? (
                        <PaginationItem key={`dots-${idx}`}>
                          <PaginationEllipsis />
                        </PaginationItem>
                      ) : (
                        <PaginationItem key={n}>
                          <PaginationLink
                            isActive={n === currentPage1}
                            onClick={() => {
                              setPage(n - 1);
                              document
                                .querySelector(".RecentPosts")
                                ?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="cursor-pointer"
                          >
                            {n}
                          </PaginationLink>
                        </PaginationItem>
                      ),
                    )}

                    <PaginationItem>
                      <PaginationNext
                        aria-label="Next"
                        onClick={() => {
                          setPage((p) => Math.min(totalPages - 1, p + 1));
                          document
                            .querySelector(".RecentPosts")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={
                          page >= totalPages - 1
                            ? "pointer-events-none opacity-50"
                            : "cursor-pointer"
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
};

export default BlogCard;
