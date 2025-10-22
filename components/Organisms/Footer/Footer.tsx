"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePageBySlug } from "@/providers/slugDataFetching";
import Form from "@/components/Molecules/Form/Form";

/** ==== Types that mirror your ACF shape ==== */
type WPLink = {
  title: string;
  url: string;
  target: string;
};

type Media = {
  url: string;
  title: string;
  alt: string;
};

type SocialItem = {
  media_image: Media;
  media_link: WPLink;
};

type FooterItem = {
  item: WPLink;
};

type TouchItem = {
  icon: Media;
  item: WPLink;
};

type FooterData = {
  quick_links: FooterItem[];
  useful_links: FooterItem[];
  categories: FooterItem[];
  get_in_touch: TouchItem[];
};

type FooterACF = {
  logo: Media;
  description: string;
  social_media_link: SocialItem[];
  footer_data: FooterData;
};

type FooterPage = {
  acf: FooterACF;
};

/** ==== Small helpers ==== */
const normalizeTarget = (t?: string) =>
  t && ["_blank", "_self", "_parent", "_top"].includes(t) ? t : "_self";

const stripTelSpaces = (href?: string) =>
  href?.startsWith("tel:") ? href.replace(/\s+/g, "") : href || "#";

export default function Footer() {
  const { data: FooterData, isLoading, error } = usePageBySlug("footer");

  const page: FooterPage | undefined = Array.isArray(FooterData)
    ? (FooterData[0] as FooterPage | undefined)
    : (FooterData as FooterPage | undefined);

  const acf = page?.acf;

  const categoriesCols = useMemo(() => {
    const list =
      acf?.footer_data?.categories
        ?.map((c: FooterItem) => c.item)
        .filter(Boolean) ?? [];
    const mid = Math.ceil(list.length / 2);
    return [list.slice(0, mid), list.slice(mid)] as const;
  }, [acf]);

  if (isLoading) {
    return (
      <footer className="bg-black text-white py-12">
        <div className="container">Loading footer…</div>
      </footer>
    );
  }

  if (error || !acf) {
    return (
      <footer className="bg-black text-white py-12">
        <div className="container">Footer unavailable.</div>
      </footer>
    );
  }

  return (
    <footer className="sec_padding !pb-0 bg-black text-white">
      <div className="container">
        <div className="flex flex-col lg:flex-row justify-between gap-10 mb-10">
          <div className="lg:w-6/12">
            {acf.logo?.url && (
              <Image
                src={acf.logo.url}
                width={277}
                height={85}
                alt={acf.logo.alt || acf.logo.title || "Footer logo"}
                priority
              />
            )}

            {acf.description && (
              <p className="max-w-[500px] mt-6">{acf.description}</p>
            )}

            {acf.social_media_link?.length > 0 && (
              <nav className="social-links mt-10" aria-label="Social media">
                <ul className="flex gap-6 items-center">
                  {acf.social_media_link.map((s: SocialItem, i: number) => {
                    const href = s.media_link?.url || "#";
                    const target = normalizeTarget(s.media_link?.target);
                    const label =
                      s.media_image?.title ||
                      s.media_link?.title ||
                      "Social link";
                    return (
                      <li key={i} className="flex">
                        <Link
                          href={href}
                          target={target}
                          rel={
                            target === "_blank"
                              ? "noopener noreferrer"
                              : undefined
                          }
                          aria-label={label}
                          className="inline-flex"
                        >
                          {s.media_image?.url ? (
                            <Image
                              src={s.media_image.url}
                              width={25}
                              height={25}
                              alt={s.media_image.alt || label}
                            />
                          ) : (
                            <span className="sr-only">{label}</span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}
          </div>

          {/* If you have a <Form /> here, render it in the sibling column */}
          <div className="lg:w-5/12 mx-auto">
            <Form />
          </div>
        </div>

        <div
          className="border 
          [border-image-source:linear-gradient(270deg,rgba(255,255,255,0)_0%,#FFFFFF_52.9%,rgba(255,255,255,0)_100%)] 
          [border-image-slice:1]"
        />

        <div className="flex flex-col xl:flex-row justify-center my-10 gap-10 xl:gap-12">
          {acf.footer_data.quick_links?.length > 0 && (
            <div className="footer_item xl:w-[17%]">
              <h3 className="text-[22px] uppercase">Quick Links</h3>
              <ul className="mt-5">
                {acf.footer_data.quick_links.map((q: FooterItem, i: number) => (
                  <li key={i} className="md:mb-3 mb-2">
                    <Link
                      href={q.item.url || "#"}
                      target={normalizeTarget(q.item.target)}
                    >
                      {q.item.title || "Link"}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {acf.footer_data.useful_links?.length > 0 && (
            <div className="footer_item xl:w-[17%]">
              <h3 className="text-[22px] uppercase">Useful Links</h3>
              <ul className="mt-5">
                {acf.footer_data.useful_links.map(
                  (u: FooterItem, i: number) => (
                    <li key={i} className="md:mb-3 mb-2">
                      <Link
                        href={u.item.url || "#"}
                        target={normalizeTarget(u.item.target)}
                      >
                        {/* WP may include &amp; already */}
                        <span
                          dangerouslySetInnerHTML={{
                            __html: u.item.title || "Link",
                          }}
                        />
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          )}

          {acf.footer_data.categories?.length > 0 && (
            <div className="footer_item xl:w-[36%]">
              <h3 className="text-[22px] uppercase">Categories</h3>
              <div className="flex justify-between gap-10">
                {categoriesCols.map((col, idx) => (
                  <div className="w-1/2" key={idx}>
                    <ul className="mt-5">
                      {col.map((c: WPLink, i: number) => (
                        <li key={`${idx}-${i}`} className="md:mb-3 mb-2">
                          <Link
                            href={c.url || "#"}
                            target={normalizeTarget(c.target)}
                          >
                            {c.title || "Category"}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {acf.footer_data.get_in_touch?.length > 0 && (
            <div className="footer_item xl:w-[30%]">
              <h3 className="text-[22px] uppercase">Get In touch</h3>
              <address className="not-italic mt-5">
                <ul>
                  {acf.footer_data.get_in_touch.map(
                    (g: TouchItem, i: number) => {
                      const href = stripTelSpaces(g.item.url);
                      const isLink =
                        href.startsWith("tel:") ||
                        href.startsWith("mailto:") ||
                        (href && href !== "#");
                      return (
                        <li key={i} className="md:mb-5 mb-3">
                          <div className="flex gap-3">
                            <div className="icon mt-[2px]">
                              {g.icon?.url ? (
                                <Image
                                  src={g.icon.url}
                                  width={20}
                                  height={20}
                                  alt={g.icon.alt || g.icon.title || "icon"}
                                  className="h-5 w-5"
                                />
                              ) : (
                                <span className="sr-only">Contact</span>
                              )}
                            </div>
                            {isLink ? (
                              <Link
                                href={href}
                                target={normalizeTarget(g.item.target)}
                              >
                                {g.item.title}
                              </Link>
                            ) : (
                              <p>{g.item.title}</p>
                            )}
                          </div>
                        </li>
                      );
                    },
                  )}
                </ul>
              </address>
            </div>
          )}
        </div>

        <div
          className="border 
          [border-image-source:linear-gradient(270deg,rgba(255,255,255,0)_0%,#FFFFFF_52.9%,rgba(255,255,255,0)_100%)] 
          [border-image-slice:1]"
        />

        <div className="bottom_data flex flex-col md:flex-row items-center justify-center gap-4 md:gap-7 py-7 text-sm md:text-base">
          <p>
            Copyrights {new Date().getFullYear()} By A1 Steels. All rights
            reserved
          </p>
          <p className="opacity-60">|</p>
          <p>
            Developed by{" "}
            <Link
              href="https://webomindapps.com/"
              target="_blank"
              className="hover:text-red-600 underline underline-offset-4"
              rel="noopener noreferrer"
            >
              Webomindapps
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
