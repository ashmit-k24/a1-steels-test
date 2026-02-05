"use client";

import React, { useState } from "react";
import FloatingInput from "@/components/Atoms/InputFields/FloatingInput";
import { ProductDetailsData } from "@/types/product";

const MAX_MM = 1000;
const SVG_BOX_SIZE = 300; // behaves like object-contain

const clamp = (v: number) => Math.min(Math.max(v, 1), MAX_MM);

interface ProfileCutSectionProps {
  data: ProductDetailsData;
}

const ProfileCutSection: React.FC<ProfileCutSectionProps> = ({ data }) => {
  const [dimensionA, setDimensionA] = useState(50);
  const [dimensionB, setDimensionB] = useState(50);

  const isShow =
    data?.acf?.profile_cut_section?.settings.show_or_hide === "Show";
  // Clamp real values
  const A = clamp(dimensionA);
  const B = clamp(dimensionB);

  // object-contain scale
  const scale = Math.min(SVG_BOX_SIZE / B, SVG_BOX_SIZE / A);

  const drawWidth = B * scale;
  const drawHeight = A * scale;

  const padding = 40;

  if (!isShow) {
    return null;
  }

  return (
    <div className="ProfileCutSection mt-20">
      <h2 className="section-title-h4 uppercase font-semibold mb-10">
        Profile Cut
      </h2>

      {/* Inputs */}
      <div className="flex gap-6 max-w-md">
        <FloatingInput
          label="Dimension A (mm)"
          value={dimensionA}
          max={MAX_MM}
          onChange={(v) => setDimensionA(v === "" ? 0 : clamp(v))}
        />

        <FloatingInput
          label="Dimension B (mm)"
          value={dimensionB}
          max={MAX_MM}
          onChange={(v) => setDimensionB(v === "" ? 0 : clamp(v))}
        />
      </div>

      {/* SVG */}
      <div className="mt-10 wrapper border border-black/10 rounded-[10px] bg-[#F8F8F8] p-3">
        <h3 className="pl-5 mt-2 text-[16px] font-medium">Design Preview</h3>
        <div className="flex">
          <div className="w-6/12 flex justify-center">
            <svg
              width={SVG_BOX_SIZE + padding * 2}
              height={SVG_BOX_SIZE + padding * 2}
              viewBox={`0 0 ${SVG_BOX_SIZE + padding * 2} ${
                SVG_BOX_SIZE + padding * 2
              }`}
            >
              {/* Rectangle */}
              <rect
                x={padding}
                y={padding}
                width={drawWidth}
                height={drawHeight}
                fill="#D6D6D6"
                stroke="#ACACAC"
              />

              {/* ---------- Dimension A ---------- */}
              <line
                x1={padding - 10}
                y1={padding}
                x2={padding - 10}
                y2={padding + drawHeight}
                stroke="#777"
                markerStart="url(#arrow)"
                markerEnd="url(#arrow)"
              />
              <text
                x={padding - 25}
                y={padding + drawHeight / 2}
                fontSize="12"
                fill="#e5383b"
                dominantBaseline="middle"
                transform={`rotate(-90 ${padding - 25} ${
                  padding + drawHeight / 2
                })`}
              >
                A = {A} mm
              </text>

              {/* ---------- Dimension B ---------- */}
              <line
                x1={padding}
                y1={padding - 10}
                x2={padding + drawWidth}
                y2={padding - 10}
                stroke="#777"
                markerStart="url(#arrow)"
                markerEnd="url(#arrow)"
              />
              <text
                x={padding + drawWidth / 2}
                y={padding - 20}
                fontSize="12"
                fill="#e5383b"
                textAnchor="middle"
              >
                B = {B} mm
              </text>

              {/* Arrow */}
              <defs>
                <marker
                  id="arrow"
                  markerWidth="6"
                  markerHeight="6"
                  refX="3"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="#777" />
                </marker>
              </defs>
            </svg>
          </div>

          <div className="w-6/12" />
        </div>
      </div>
    </div>
  );
};

export default ProfileCutSection;
