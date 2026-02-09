import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

interface TheProblemProps {
  data: {
    acf: {
      the_problem_with_traditional_lapping?: {
        heading?: string;
        list?: {
          icon: {
            url: string;
            alt?: string;
            title?: string;
          };
          content: string;
        }[];
        image?: {
          url: string;
          alt?: string;
          title?: string;
        };
      };
    };
  };
}

const TheProblem: React.FC<TheProblemProps> = ({ data }) => {
  const section = data?.acf?.the_problem_with_traditional_lapping;
  if (!section) return null;

  const { heading = "", list = [], image } = section;

  return (
    <section className="TheProblem sec_padding">
      <div className="container">
        <div className="flex flex-col md:flex-row">
          {/* Left: Heading + List */}
          <div className="md:w-1/2">
            {heading && (
              <h2 className="section-title-h2 uppercase">{heading}</h2>
            )}

            <ul className="w-full lg:w-9/12 flex flex-col items-start mt-10 lg:mt-14">
              {list.map((item, index) => (
                <li
                  key={index}
                  className={`flex gap-6 text-base lg:text-[20px] leading-[130%] py-5 px-4 ${
                    index !== list.length - 1 ? "border-b border-[#000000]" : ""
                  }`}
                >
                  {item.icon?.url && (
                    <Image
                      src={item.icon.url}
                      height={26}
                      width={26}
                      alt={item.icon.alt || item.icon.title || "icon"}
                      className="object-contain w-full max-w-[32px]"
                    />
                  )}

                  {item.content}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Image */}
          <div className="md:w-1/2 mt-auto">
            {image?.url && (
              <Image
                src={image.url || IMAGE_URLS.PLACEHOLDER}
                alt={image.alt || image.title || "Problem Image"}
                height={293}
                width={631}
                className="h-auto w-auto object-contain mt-10 lg:mt-0"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheProblem;
