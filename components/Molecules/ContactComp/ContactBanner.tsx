import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import EnquireForm from "../Form/EnquireForm";
import { IMAGE_URLS } from "@/constants/images.constants";

interface SocialMediaItem {
  link: {
    title?: string;
    url: string;
    target?: string;
  };
  image: {
    url: string;
    title?: string;
    alt?: string;
  };
}

interface ContactBannerProps {
  data: {
    acf: {
      contact_banner?: {
        heading?: string;
        content?: string; // HTML string
        phone?: string;
        email?: string;
        address?: string; // HTML string
        social_media?: SocialMediaItem[];
      };
    };
  };
}

const ContactBanner: React.FC<ContactBannerProps> = ({ data }) => {
  const section = data?.acf?.contact_banner;
  if (!section) return null;

  const {
    heading = "",
    content = "",
    phone = "",
    email = "",
    address = "",
    social_media = [],
  } = section;

  const telHref = phone?.trim()
    ? `tel:${phone.replace(/\s+/g, "")}`
    : undefined;
  const mailHref = email?.trim() ? `mailto:${email}` : undefined;

  return (
    <section className="ContactBanner sec_padding">
      <div className="flex flex-col md:flex-row gap-7 md:gap-14 container">
        <div className="w-full md:w-1/2">
          <div className="contact_info flex flex-col gap-4 bg-theme rounded-[24px] py-7 px-8 h-full">
            {/* Heading */}
            <h1 className="section-title-h2 text-white">{heading || ""}</h1>

            {/* Content from ACF (HTML) */}
            {content && (
              <div
                className="text-base md:text-[20px] text-white leading-[130%]"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}

            {/* Contact Info */}
            <div className="info mt-6 md:mt-14">
              <ul className="flex flex-col gap-4 wrap">
                {phone && (
                  <li className="flex items-center text-white gap-3 md:gap-6 text-base md:text-[18px]">
                    <Phone
                      strokeWidth={1.25}
                      size={20}
                      className="w-[20px] h-[20px]"
                    />
                    {telHref ? (
                      <a href={telHref}>{phone}</a>
                    ) : (
                      <span>{phone}</span>
                    )}
                  </li>
                )}

                {email && (
                  <li className="flex items-center text-white gap-3 md:gap-6 text-base md:text-[18px]">
                    <Mail
                      strokeWidth={1.25}
                      size={20}
                      className="w-[20px] h-[20px]"
                    />
                    {mailHref ? (
                      <a href={mailHref}>{email}</a>
                    ) : (
                      <span>{email}</span>
                    )}
                  </li>
                )}

                {address && (
                  <li className="flex items-center text-white gap-3 md:gap-6 text-base md:text-[18px]">
                    <MapPin
                      strokeWidth={1.25}
                      size={25}
                      className="w-[40px] md:w-[25px] h-[20px]"
                    />
                    <div
                      className="text-sm md:text-[18px]"
                      dangerouslySetInnerHTML={{ __html: address }}
                    />
                  </li>
                )}
              </ul>
            </div>

            {/* Gradient Divider */}
            <div
              className="mt-5 border 
                [border-image-source:linear-gradient(270deg,rgba(255,255,255,0)_0%,#FFFFFF_52.9%,rgba(255,255,255,0)_100%)] 
                [border-image-slice:1]"
            />

            {/* Social Icons (dynamic) */}
            {social_media && social_media.length > 0 && (
              <div className="social-icons">
                <h3 className="text-white mb-4 text-[20px]">Stay Connected</h3>
                <ul className="flex gap-5">
                  {social_media.map((item, idx) => {
                    const href = item.link?.url || "#";
                    const target = item.link?.target || undefined;
                    const imgUrl = item.image?.url;
                    const imgAlt =
                      item.image?.alt || item.image?.title || "social icon";

                    if (!imgUrl) return null;

                    return (
                      <li key={idx}>
                        {/* If you prefer plain <a>, you can swap this Link */}
                        <Link href={href} target={target}>
                          <Image
                            src={imgUrl || IMAGE_URLS.PLACEHOLDER}
                            height={25}
                            width={25}
                            alt={imgAlt}
                            className="invert-1"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="w-full md:w-1/2 my-auto">
          <EnquireForm />
        </div>
      </div>
    </section>
  );
};

export default ContactBanner;
