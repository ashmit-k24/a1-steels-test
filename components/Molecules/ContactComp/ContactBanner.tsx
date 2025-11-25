import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import EnquireForm from "../Form/EnquireForm";

function ContactBanner() {
  return (
    <section className="ContactBanner sec_padding">
      <div className="flex flex-col md:flex-row gap-7 md:gap-14 container">
        <div className="w-full md:w-1/2">
          <div className="contact_info flex flex-col gap-4 bg-[#007956] rounded-[24px] py-7 px-8">
            <h1 className="section-title-h2 text-white">Contact us</h1>
            <p className="text-[20px] text-white leading-[130%]">
              Your details help us connect with you and understand your project
              needs.
            </p>

            <div className="info mt-14">
              <ul className="flex flex-col gap-4 wrap">
                <li className="flex items-center text-white gap-6 text-[18px]">
                  <Phone
                    strokeWidth={1.25}
                    size={20}
                    className="w-[20px] h-[20px]"
                  />
                  <a href="tel:91 955795957">+91 9557 95957</a>
                </li>
                <li className="flex items-center text-white gap-6 text-[18px]">
                  <Mail
                    strokeWidth={1.25}
                    size={20}
                    className="w-[20px] h-[20px]"
                  />
                  <a href="mailto:sales@a1steel.com">sales@a1steel.com</a>
                </li>
                <li className="flex items-center text-white gap-6 text-[18px]">
                  <MapPin
                    strokeWidth={1.25}
                    size={20}
                    className="w-[20px] h-[20px]"
                  />
                  <p>
                    SF No. 407/2, Annamalai Nagar Kovai Road, Palladam Tirupur,
                    Tamil Nadu - 641662
                  </p>
                </li>
              </ul>
            </div>

            <div
              className="border 
                        [border-image-source:linear-gradient(270deg,rgba(255,255,255,0)_0%,#FFFFFF_52.9%,rgba(255,255,255,0)_100%)] 
                        [border-image-slice:1]"
            />

            <div className="social-icons">
              <h3 className="text-white mb-4 text-[20px]">Stay Connected</h3>
              <ul className="flex gap-5">
                <li>
                  <Link href="">
                    <Image
                      src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/linkedin.svg"
                      height={25}
                      width={25}
                      alt="linkedin"
                    />
                  </Link>
                </li>
                <li>
                  <Link href="">
                    <Image
                      src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Twitter.svg"
                      height={25}
                      width={25}
                      alt="Twitter"
                    />
                  </Link>
                </li>
                <li>
                  <Link href="">
                    <Image
                      src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/instagram.svg"
                      height={25}
                      width={25}
                      alt="Instagram"
                    />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 my-auto">
          <EnquireForm />
        </div>
      </div>
    </section>
  );
}

export default ContactBanner;
