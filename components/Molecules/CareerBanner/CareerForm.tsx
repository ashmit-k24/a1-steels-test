"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import { Textarea } from "@/components/ui/textarea";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";

export default function CareerForm() {
  const [fileName, setFileName] = useState("");

  return (
    <div className="CareerForm bg-white rounded-[24px] p-5 lg:p-[34px]">
      <h2 className="text-[28px] font-semibold mb-8">
        Interested in joining us?
      </h2>

      <form action="">
        <div className="input-group mb-4">
          <Label className="mb-2">Name</Label>
          <Input
            type="text"
            placeholder="Name"
            className="h-[50px] focus:shadow-[0px] border border-[#D8D8D8]"
          />
        </div>
        <div className="input-group mb-4">
          <Label className="mb-2">Phone Number</Label>
          <Input
            type="number"
            placeholder="Phone Number"
            className="h-[50px] focus:shadow-[0px] border border-[#D8D8D8]"
          />
        </div>
        <div className="input-group mb-4">
          <Label className="mb-2">Email</Label>
          <Input
            type="email"
            placeholder="Email"
            className="h-[50px] focus:shadow-[0px] border border-[#D8D8D8]"
          />
        </div>
        <div className="input-group mb-4">
          <Label className="mb-2">Select Role</Label>
          <Select>
            <SelectTrigger className="w-full !h-[50px] focus:shadow-[0px]">
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruits</SelectLabel>
                <SelectItem value="Sales Executive">Sales Executive</SelectItem>
                <SelectItem value="Purchase Executive">
                  Purchase Executive
                </SelectItem>
                <SelectItem value="Transport Coordinator">
                  Transport Coordinator
                </SelectItem>
                <SelectItem value="Accounts Executive">
                  Accounts Executive
                </SelectItem>
                <SelectItem value="Driver">Driver</SelectItem>
                <SelectItem value="Warehouse Staff / Labor">
                  Warehouse Staff / Labor
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="mb-4">
          <Label className="mb-2 block">Upload Resume</Label>
          <Input
            id="resume"
            type="file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setFileName(file.name);
            }}
          />
          <label
            htmlFor="resume"
            className="
          flex items-center gap-2 cursor-pointer
          rounded-lg bg-[#FFFFFF1A] border border-[#D8D8D8]
          px-4 py-3 text-black text-sm
          hover:bg-white/10 transition
        "
          >
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/upload.svg"
              height={28}
              width={28}
              alt="upload"
            />

            <span>Upload Resume</span>
          </label>

          {/* Selected File Name */}
          {fileName && (
            <p className="mt-2 text-sm text-green-700 truncate">
              <span className="font-medium">{fileName}</span>
            </p>
          )}
        </div>
        <div className="input-group mb-4">
          <Label className="mb-2">Message</Label>
          <Textarea
            className="focus:shadow-[0px] border border-[#D8D8D8]"
            placeholder="Type your message here."
          />
        </div>
        <ThemeButton size="lg" variant="primary" href="#">
          Submit
        </ThemeButton>
      </form>
    </div>
  );
}
