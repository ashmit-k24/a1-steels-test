"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { removeMarginFromFirstHeading } from "@/utils/removeMarginFromFirstHeading";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { motion, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ContentSectionProps } from "./contentSection.types";
import { Link2, Check } from "lucide-react";

const ContentSection: React.FC<ContentSectionProps> = ({ data }) => {
  const [shareUrl, setShareUrl] = useState("");
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const contentContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: contentContainerRef,
    offset: ["16% end", "70% start"],
  });
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(true);
      window.removeEventListener("scroll", handleScroll);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
  }, []);

  useEffect(() => {
    const headerElement = document.querySelector("header");
    if (headerElement) {
      setHeaderHeight(headerElement.offsetHeight);
    }

    const handleResize = () => {
      if (headerElement) {
        setHeaderHeight(headerElement.offsetHeight);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    removeMarginFromFirstHeading(".wp-blog-content-rendered");
  }, [data]);

  const socialLinks = useMemo(() => {
    if (!shareUrl) return null;

    return {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        shareUrl,
      )}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        shareUrl,
      )}`,
    };
  }, [shareUrl]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  if (!data) return null;

  return (
    <>
      {hasScrolled && (
        <motion.div
          className="fixed left-0 w-full h-1 bg-transparent z-50"
          style={{ top: `${headerHeight}px` }}
        >
          <motion.div
            className="h-full bg-secondary-bg"
            style={{
              scaleX: scrollYProgress,
              transformOrigin: "0%",
            }}
          />
        </motion.div>
      )}

      <section className="ContentSection sec_padding blog-detail-content">
        <div className="container">
          <div className="flex flex-col md:flex-row md:gap-x-[54px] xl:gap-x-[92px] relative">
            {/* Share Section */}
            <div className="w-auto md:flex flex-col items-baseline md:sticky top-20 h-full ">
              <h3 className="font-poppins mb-0 font-medium text-[20px] leading-6 tracking-[0.02em]">
                Share
              </h3>
              <div className="flex flex-row mb-6 md:mb-0 md:flex-col gap-x-2 gap-y-3 mt-3 md:mt-[23px]">
                {socialLinks && (
                  <>
                    <Link
                      href={socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black-variant bg-[#F4F4F4] group w-[48px] h-[48px] hover:bg-theme flex justify-center items-center rounded-[50%]"
                    >
                      <Image
                        src={IMAGE_URLS.FACEBOOK}
                        width={8}
                        height={11}
                        alt="Facebook"
                        className="group-hover:invert-100"
                      />
                    </Link>

                    <Link
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black-variant bg-[#F4F4F4] w-[48px] h-[48px] group hover:bg-theme flex justify-center items-center rounded-[50%]"
                    >
                      <Image
                        src={IMAGE_URLS.LINKEDIN}
                        width={8}
                        height={11}
                        alt="LinkedIn"
                        className="!block w-3 group-hover:invert-100"
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="bg-black-variant bg-[#F4F4F4] w-[48px] h-[48px] flex justify-center items-center rounded-[50%] cursor-pointer hover:bg-theme hover:text-white transition-colors"
                      title="Copy Link"
                    >
                      {isCopied ? (
                        <Check size={18} className="text-green-900" />
                      ) : (
                        <Link2 size={18} />
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>

            <div
              ref={contentContainerRef}
              className="md:max-w-[1100px] ml-auto content-container px-[0!important]"
            >
              <div className="flex flex-col md:flex-row">
                {data?.content?.rendered && (
                  <div
                    className="wp-blog-content-rendered"
                    dangerouslySetInnerHTML={{
                      __html: SanitizeHtml(data.content.rendered),
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContentSection;
