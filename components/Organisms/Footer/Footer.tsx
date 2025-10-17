import React from "react";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Form from "@/components/Molecules/Form/Form";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <section className="sec_padding !pb-0 footer bg-black">
      <div className="container">
        <div className="flex justify-between mb-10">
          <div className="w-6/12">
            <Image
              src={IMAGE_URLS.FOOTER_LOGO}
              width={277}
              height={85}
              alt="logo"
            />
            <p className="text-white max-w-[500px] mt-6">
              Trusted by builders across India, A1 Steels provides high-quality
              construction materials from leading manufacturers, ensuring
              on-time delivery, tailored solutions, and cost-effective pricing
              for projects of any scale.
            </p>
            <div className="social-links mt-10 flex justify-start">
              <ul className="flex gap-6">
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <li className="flex justify-center items-center">
                    <Image
                      src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Linkedin.svg"
                      width={25}
                      height={25}
                      alt=""
                    />
                  </li>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <li className="flex justify-center items-center">
                    <Image
                      src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/Twitter.svg"
                      width={25}
                      height={25}
                      alt=""
                    />
                  </li>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <li className="flex justify-center items-center">
                    <Image
                      src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/instagram.svg"
                      width={25}
                      height={25}
                      alt=""
                    />
                  </li>
                </a>
              </ul>
            </div>
          </div>
          <div className="w-5/12 mx-auto">
            <Form />
          </div>
        </div>
        <div
          className="border 
            [border-image-source:linear-gradient(270deg,rgba(255,255,255,0)_0%,#FFFFFF_52.9%,rgba(255,255,255,0)_100%)] 
            [border-image-slice:1]
            "
        ></div>

        <div className="flex justify-center my-10 gap-10">
          <div className="footer_item w-[17%]">
            <h3 className="text-[22px] text-white uppercase">Quick Links</h3>

            <ul className="text-white mt-5">
              <li className="md:mb-3 mb-2">
                <Link href="#">About us</Link>
              </li>
              <li className="md:mb-3 mb-2">
                <Link href="#">Career</Link>
              </li>
            </ul>
          </div>
          <div className="footer_item w-[17%]">
            <h3 className="text-[22px] text-white uppercase">Useful Links</h3>

            <ul className="text-white mt-5">
              <li className="md:mb-3 mb-2">
                <Link href="#">Terms & Conditions</Link>
              </li>
              <li className="md:mb-3 mb-2">
                <Link href="#">Privacy Policy</Link>
              </li>
              <li className="md:mb-3 mb-2">
                <Link href="#">FAQs</Link>
              </li>
            </ul>
          </div>
          <div className="footer_item w-[36%]">
            <h3 className="text-[22px] text-white uppercase">Categories</h3>

            <div className="flex justify-between gap-10">
              <div className="w-1/2">
                <ul className="text-white mt-5">
                  <li className="md:mb-3 mb-2">
                    <Link href="#">Structural steel</Link>
                  </li>
                  <li className="md:mb-3 mb-2">
                    <Link href="#">Roofing sheets</Link>
                  </li>
                  <li className="md:mb-3 mb-2">
                    <Link href="#">Wall Putty</Link>
                  </li>
                  <li className="md:mb-3 mb-2">
                    <Link href="#">Cements</Link>
                  </li>
                </ul>
              </div>
              <div className="w-1/2">
                <ul className="text-white mt-5">
                  <li className="md:mb-3 mb-2">
                    <Link href="#">ACC Blocks</Link>
                  </li>
                  <li className="md:mb-3 mb-2">
                    <Link href="#">Paints</Link>
                  </li>
                  <li className="md:mb-3 mb-2">
                    <Link href="#">Rainforcement bars</Link>
                  </li>
                  <li className="md:mb-3 mb-2">
                    <Link href="#">Bitumen</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer_item w-[30%]">
            <h3 className="text-[22px] text-white uppercase">Get In touch</h3>

            <ul className="text-white mt-5">
              <li className="md:mb-5 mb-3">
                <div className="flex gap-3">
                  <div className="icon">
                    <MapPin strokeWidth={1.25} size="20" />
                  </div>
                  <p>
                    SF No. 407/2, Annamalai Nagar <br /> Kovai Road, Palladam
                    Tirupur, <br />
                    Tamil Nadu – 641662
                  </p>
                </div>
              </li>
              <li className="md:mb-5 mb-3">
                <div className="flex gap-3">
                  <div className="icon">
                    <Phone strokeWidth={1.25} size="20" />
                  </div>
                  <Link href="tel:+91 9557 95957">+91 9557 95957</Link>
                </div>
              </li>
              <li className="md:mb-5 mb-3">
                <div className="flex gap-3">
                  <div className="icon">
                    <Mail strokeWidth={1.25} size="20" />
                  </div>
                  <Link href="mailto:sales@a1steels.com">
                    sales@a1steels.com
                  </Link>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div
          className="border 
            [border-image-source:linear-gradient(270deg,rgba(255,255,255,0)_0%,#FFFFFF_52.9%,rgba(255,255,255,0)_100%)] 
            [border-image-slice:1]
            "
        ></div>

        <div className="bottom_data text-white flex justify-center gap-7 py-7">
          <p>
            Copyrights {new Date().getFullYear()} By A1 Steel. All rights
            reserved
          </p>
          <p>
            Developed by{" "}
            <Link
              href="https://webomindapps.com/"
              target="_blank"
              className="hover:text-red-600"
            >
              Webomindapps
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
