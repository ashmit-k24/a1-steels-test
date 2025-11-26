import Image from "next/image";
import React from "react";

export default function TheProblem() {
  return (
    <section className="TheProblem sec_padding">
      <div className="container">
        <div className="flex">
          <div className="w-1/2">
            <h2 className="section-title-h2 uppercase">
              THE PROBLEM WITH TRADITIONAL LAPPING
            </h2>
            <ul>
              <li className="flex gap-6">
                <Image
                  src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/lens.svg"
                  height={33}
                  width={33}
                  alt="lens"
                />
                Requires extra rebar length, increasing material costs
              </li>
            </ul>
          </div>
          <div className="w-1/2"></div>
        </div>
      </div>
    </section>
  );
}
