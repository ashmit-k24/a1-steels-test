"use client";

import Card from "@/components/Atoms/Card/card";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { IMAGE_URLS } from "@/constants/images.constants";
import { extractParagraphs } from "@/utils/extractParagraph";
import clsx from "clsx";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import SkeletonCard from "./SkeletonCard";
import { formatDate } from "@/utils/timeFormat";

export const CardSection: React.FC<CardSectionProps> = ({
  data,
  allBlogs,
  currentPage,
  setPage,
  setCategory,
  refetch,
  isLoading,
  categories,
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryParam = searchParams.get("category") || "all";

  const totalPages = Math.ceil((allBlogs ?? 0) / 9);

  const allCategories: Category[] = [
    { slug: "all", name: "All" },
    ...categories,
  ];

  const [activeCategorySlug, setActiveCategorySlug] =
    React.useState(categoryParam);
  useEffect(() => {
    setActiveCategorySlug(categoryParam);
  }, [categoryParam]);

  const refetchRef = useRef(refetch);

  useEffect(() => {
    refetchRef.current = refetch;
  }, [refetch]);

  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const handleButtonClick = (categorySlug: string) => {
    setActiveCategorySlug(categorySlug);
    setPage(1);
    setCategory(categorySlug === "all" ? "" : categorySlug);
    refetchRef.current();

    const newUrl =
      categorySlug === "all" ? "/blog" : `/blog?category=${categorySlug}`;
    router.push(newUrl, { scroll: false });

    if (isMobile) {
      document
        .querySelector(".card-container")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    refetchRef.current();
    document
      .querySelector(".cardSection")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const SKELETON_COUNT = 9;

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(1);

      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);

      if (currentPage <= 2) {
        endPage = Math.min(totalPages - 1, 4);
      } else if (currentPage >= totalPages - 1) {
        startPage = Math.max(2, totalPages - 3);
      }

      if (startPage > 2) {
        pageNumbers.push("ellipsis-start");
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }

      if (endPage < totalPages - 1) {
        pageNumbers.push("ellipsis-end");
      }

      pageNumbers.push(totalPages);
    }

    return pageNumbers;
  };

  const filteredCategories = allCategories.filter(
    (category) =>
      category.name !== "Pinelabs Blogs" &&
      category.name !== "Qwikcilver Case study",
  );

  return (
    <section
      className="cardSection py-15 md:py-30 md:rounded-t-[60px] blog-cardsection-overlay"
      id="card-section"
    >
      <div className="container">
        {/* Render dynamic category buttons (including "All") */}
        <div className="max-w-[1200px] mx-auto flex flex-wrap justify-start md:justify-center gap-x-3 gap-y-4">
          {filteredCategories.map((category) => (
            <button
              key={category.slug}
              onClick={() => handleButtonClick(category.slug)}
              className={clsx(
                "font-poppins rounded-[32px] font-medium py-[11px] px-[24px] xl:px-[32px] duration-500 text-heading-color text-[16px] xl:text-[18px] leading-[24px] md:leading-[27px]",
                activeCategorySlug === category.slug.toString()
                  ? "bg-alt-bg hover:bg-[#B4DC21]"
                  : "bg-white hover:bg-[#F1F3EF]",
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
        <div className="mt-[60px] md:mt-[100px] card-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-[40px] md:gap-y-[80px]">
            {isLoading
              ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
                  <SkeletonCard key={`skeleton-${index}`} />
                ))
              : data?.map((card, index) => (
                  <Card
                    key={index}
                    imageSrc={
                      card?.featured_image_url ||
                      card?.yoast_head_json?.featured_image_url ||
                      IMAGE_URLS.NO_IMG_PLACEHOLDER
                    }
                    imageAlt={card?.imageAlt || "card"}
                    title={card?.title.rendered}
                    description={extractParagraphs(card?.content?.rendered)}
                    linkHref={`blog/${card?.slug}`}
                    authorName={card?.author_name}
                    publishedDate={formatDate(card?.date)}
                    readingTime={card?.reading_time}
                  />
                ))}
          </div>
        </div>

        {/* Pagination */}
        {totalPages >= 1 && (
          <div className="flex justify-center mt-20">
            <Pagination>
              <PaginationContent>
                {/* Previous button */}
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1) {
                        handlePageChange(currentPage - 1);
                      }
                    }}
                    className={
                      currentPage <= 1 ? "pointer-events-none opacity-50" : ""
                    }
                  />
                </PaginationItem>

                {getPageNumbers().map((pageNum, index) =>
                  typeof pageNum === "number" ? (
                    <PaginationItem key={index}>
                      <PaginationLink
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handlePageChange(pageNum);
                        }}
                        isActive={pageNum === currentPage}
                      >
                        {pageNum}
                      </PaginationLink>
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={`ellipsis-${index}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ),
                )}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < totalPages) {
                        handlePageChange(currentPage + 1);
                      }
                    }}
                    className={
                      currentPage >= totalPages
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </section>
  );
};
