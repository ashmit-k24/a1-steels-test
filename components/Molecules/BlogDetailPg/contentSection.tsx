"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import { removeMarginFromFirstHeading } from "@/utils/removeMarginFromFirstHeading";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { motion, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

const ContentSection: React.FC<ContentSectionProps> = ({ data }) => {
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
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
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        shareUrl,
      )}&text=${encodeURIComponent("Check out this blog post!")}`,
    };
  }, [shareUrl]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl).then(() => setCopied(true));
  };

  const resetCopied = () => setCopied(false);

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
          <div className="flex flex-col md:flex-row md:gap-x-[54px] xl:gap-x-[92px] justify-center relative">
            {/* Share Section */}
            {/* <div className="w-auto md:flex flex-col items-center xl:ml-[-4%] md:sticky top-20 h-full ">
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
											className="bg-black-variant w-[32px] h-[32px] flex justify-center items-center rounded-[50%]"
										>
											<Image
												src={
													IMAGE_URLS.FACEBOOK_ICON
												}
												width={8}
												height={11}
												alt="Facebook"
											/>
										</Link>

										<Link
											href={socialLinks.linkedin}
											target="_blank"
											rel="noopener noreferrer"
											className="bg-black-variant w-[32px] h-[32px] flex justify-center items-center rounded-[50%]"
										>
											<Image
												src={
													IMAGE_URLS.LINKEDIN_ICON
												}
												width={8}
												height={11}
												alt="LinkedIn"
												className="!block w-3"
											/>
										</Link>

										<Link
											href={socialLinks.twitter}
											target="_blank"
											rel="noopener noreferrer"
											className="bg-black-variant w-[32px] h-[32px] flex justify-center items-center rounded-[50%]"
										>
											<Image
												src={
													IMAGE_URLS.TWITTER_ICON
												}
												width={14}
												height={11}
												alt="Twitter"
											/>
										</Link>

										<button
											onClick={copyToClipboard}
											className="bg-black-variant w-[32px] h-[32px] flex justify-center items-center rounded-[50%]"
											title={
												copied
													? "Copied!"
													: "Copy link"
											}
											onBlur={resetCopied}
										>
											<Image
												src={IMAGE_URLS.COPY_ICON}
												width={14}
												height={14}
												alt="Copy"
											/>
										</button>
									</>
								)}
							</div>
						</div> */}

            <div
              ref={contentContainerRef}
              className="md:max-w-[950px] content-container px-[0!important]"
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
