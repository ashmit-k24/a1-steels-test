"use client";

import React, { useRef } from "react";
// import SeamlessPipeCircularCalculator from "@/components/Molecules/Calculators/SeamlessPipeCircularCalculator";
import SteelSheetCalculator from "@/components/Molecules/Calculators/SteelSheetCalculator";
import {
  CalculatorFilterButton,
  CalculatorFilterGroup,
} from "@/components/Atoms/Calculator/CalculatorComponents";
import HollowCircularSectionCalculator from "@/components/Molecules/Calculators/HollowCircularSectionCalculator";
import HollowSquareSectionCalculator from "@/components/Molecules/Calculators/HollowSquareSectionCalculator";
import RoundSteelBarsCalculator from "@/components/Molecules/Calculators/RoundSteelBarsCalculator";
import SquareSteelBars from "@/components/Molecules/Calculators/SquareSteelBars";
import FlatBars from "@/components/Molecules/Calculators/FlatBars";
import EqualAnglesCalculator from "@/components/Molecules/Calculators/EqualAnglesCalculator";
import UnEqualAngles from "@/components/Molecules/Calculators/UnEqualAngles";
import ChannelISMC from "@/components/Molecules/Calculators/ChannelISMC";
import BeamsISMB from "@/components/Molecules/Calculators/BeamsISMB";
import BeamsNPB from "@/components/Molecules/Calculators/BeamsNPB";
import BeamsWPB from "@/components/Molecules/Calculators/BeamsWPB";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import ListItem from "./ListItem";
import { X } from "lucide-react";
import { useCalculatorList } from "@/providers/calculatorList/CalculatorListProvider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { toast } from "sonner";
import TMTCalculator from "@/components/Molecules/Calculators/TMTCalculator";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Suspense, useMemo, useEffect } from "react";

type CalcKey =
  | "steel"
  // | "pipe"
  | "hollow-circle"
  | "hollow-square"
  | "round-steel-bars"
  | "square-steel-bars"
  | "flat-bars"
  | "equal-angles-calculator"
  | "unequal-angles"
  | "channel-ISMC"
  | "beams-ISMC"
  | "beams-NPB"
  | "beams-WPB"
  | "purlin"
  | "TMT-Bars";

const calcOptions: { label: string; value: CalcKey }[] = [
  { label: "Steel Sheets and plates", value: "steel" },
  // { label: "Seamless Pipe (Circular)", value: "pipe" },
  { label: "Hollow structural sections - circular", value: "hollow-circle" },
  { label: "Hollow structural sections - square", value: "hollow-square" },
  { label: "Round Steel Bars", value: "round-steel-bars" },
  { label: "Square Steel Bars", value: "square-steel-bars" },
  { label: "Flat Bars", value: "flat-bars" },
  { label: "Equal Angles", value: "equal-angles-calculator" },
  { label: "Unequal Angles", value: "unequal-angles" },
  { label: "Channel-ISMC", value: "channel-ISMC" },
  { label: "Beams-ISMB", value: "beams-ISMC" },
  { label: "Beams-NPB", value: "beams-NPB" },
  { label: "Beams-WPB", value: "beams-WPB" },
  { label: "TMT-Bars", value: "TMT-Bars" },
];

const CalculatorContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const typeParam = searchParams.get("type") as CalcKey;
  const initialCalc =
    calcOptions.find((opt) => opt.value === typeParam)?.value || "steel";

  const [selectedCalc, setSelectedCalc] = React.useState<CalcKey>(initialCalc);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [isAddItemOpen, setIsAddItemOpen] = React.useState(false);

  // Update URL when selection changes
  const handleSelectCalc = (value: CalcKey) => {
    setSelectedCalc(value);
    const params = new URLSearchParams(searchParams.toString());
    params.set("type", value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Sync state if URL param changes (e.g. back button)
  useEffect(() => {
    if (typeParam && typeParam !== selectedCalc) {
      const isValid = calcOptions.some((opt) => opt.value === typeParam);
      if (isValid) {
        setSelectedCalc(typeParam);
      }
    }
  }, [typeParam, selectedCalc]);

  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return calcOptions;
    return calcOptions.filter((opt) =>
      opt.label.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm]);
  const [fullName, setFullName] = React.useState("");
  const [zipCode, setZipCode] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errors, setErrors] = React.useState({
    fullName: "",
    phone: "",
    zipCode: "",
  });

  const { items } = useCalculatorList();

  const pdfRef = useRef<HTMLDivElement | null>(null);

  // Clear error when user starts typing
  const handleFullNameChange = (value: string) => {
    setFullName(value);
    if (errors.fullName) {
      setErrors((prev) => ({ ...prev, fullName: "" }));
    }
  };

  const handlePhoneChange = (value: string) => {
    const cleaned = value.replace(/[^0-9\+\-\(\)\s]/g, "");
    setPhone(cleaned);
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: "" }));
    }
  };

  const handleZipCodeChange = (value: string) => {
    const cleaned = value.replace(/[^a-zA-Z0-9\s\-]/g, "");
    setZipCode(cleaned);
    if (errors.zipCode) {
      setErrors((prev) => ({ ...prev, zipCode: "" }));
    }
  };

  const handleRequestQuotation = async () => {
    // Reset errors
    const newErrors = { fullName: "", phone: "", zipCode: "" };
    let hasError = false;

    // Validation
    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required";
      hasError = true;
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
      hasError = true;
    } else if (fullName.trim().length > 100) {
      newErrors.fullName = "Name must be less than 100 characters";
      hasError = true;
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
      hasError = true;
    } else {
      // Phone validation: should contain only digits, spaces, +, -, () and be 10-15 digits
      const phoneDigits = phone.replace(/[\s\-\(\)\+]/g, "");
      if (!/^\d{10,15}$/.test(phoneDigits)) {
        newErrors.phone = "Enter a valid phone number (10-15 digits)";
        hasError = true;
      }
    }

    if (!zipCode.trim()) {
      newErrors.zipCode = "Zip code is required";
      hasError = true;
    } else if (!/^[a-zA-Z0-9\s\-]{4,10}$/.test(zipCode.trim())) {
      newErrors.zipCode = "Enter a valid zip code (4-10 characters)";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      toast.error("Please fix the errors in the form");
      return;
    }

    if (items.length === 0) {
      toast.error("Please add at least one item to request a quotation");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/calculator-quotation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          phone,
          zipCode,
          items: items.map((item) => ({
            title: item.title,
            subtitle: item.subtitle,
            quantity: item.quantity,
            totalWeightKg: item.totalWeightKg,
          })),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Quotation request sent successfully!");
        // Reset form
        setFullName("");
        setPhone("");
        setZipCode("");
        setErrors({ fullName: "", phone: "", zipCode: "" });
        setIsAddItemOpen(false);
      } else {
        toast.error(data.error || "Failed to send quotation request");
      }
    } catch (error) {
      console.error("Error submitting quotation:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!items.length) {
      console.warn("No items to export");
      return;
    }

    try {
      // Typed dynamic imports
      const jsPDFModule = await import("jspdf");
      const autoTableModule = await import("jspdf-autotable");

      const JsPDFConstructor = (jsPDFModule as typeof import("jspdf")).default;
      const autoTable = (autoTableModule as typeof import("jspdf-autotable"))
        .default;

      const doc = new JsPDFConstructor("p", "mm", "a4");

      // Header
      doc.setFontSize(14);
      doc.text("Weight Calculator – Items Summary", 14, 18);

      // Table data
      const head: string[][] = [
        ["Title", "Details", "Qty", "Total Weight (kg)"],
      ];
      const body: string[][] = items.map((item) => [
        item.title,
        item.subtitle ?? "--",
        String(item.quantity ?? ""),
        item.totalWeightKg != null ? item.totalWeightKg.toFixed(2) : "--",
      ]);

      autoTable(doc, {
        startY: 24,
        head,
        body,
        styles: {
          fontSize: 9,
          cellPadding: 2,
        },
        headStyles: {
          fillColor: [0, 121, 86], // your green brand color
          textColor: 255,
        },
        margin: { left: 10, right: 10 },
      });

      doc.save("calculator-items.pdf");
    } catch (error) {
      console.error("Failed to generate PDF", error);
    }
  };

  const renderCalculator = () => {
    switch (selectedCalc) {
      case "steel":
        return <SteelSheetCalculator />;
      case "hollow-circle":
        return <HollowCircularSectionCalculator />;
      case "hollow-square":
        return <HollowSquareSectionCalculator />;
      case "round-steel-bars":
        return <RoundSteelBarsCalculator />;
      case "square-steel-bars":
        return <SquareSteelBars />;
      case "flat-bars":
        return <FlatBars />;
      case "equal-angles-calculator":
        return <EqualAnglesCalculator />;
      case "unequal-angles":
        return <UnEqualAngles />;
      case "channel-ISMC":
        return <ChannelISMC />;
      case "beams-ISMC":
        return <BeamsISMB />;
      case "beams-NPB":
        return <BeamsNPB />;
      case "beams-WPB":
        return <BeamsWPB />;

      case "TMT-Bars":
        return <TMTCalculator />;
      default:
        return (
          <div className="p-6 border rounded-md bg-gray-50 text-gray-600">
            Select a calculator from the left panel.
          </div>
        );
    }
  };

  return (
    <div className="CalculatorOrg py-10 relative">
      <div className="container">
        <div className="flex justify-between">
          <h2 className="section-title-h2 mb-5">Calculator</h2>

          <div>
            <button
              type="button"
              onClick={() => setIsAddItemOpen(true)}
              className="flex cursor-pointer relative gap-3 font-medium addItem border border-theme text-theme py-2 px-4 rounded-full items-center"
            >
              Add item
              <Image src={IMAGE_URLS.LIST} alt="list" height={20} width={20} />
              <div className="countList text-sm absolute -top-2 -right-2 bg-black h-[26px] w-[26px] flex justify-center items-center text-white rounded-full">
                {items.length}
              </div>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-3">
          <aside className="calculator md:w-5/12 lg:w-4/12 xl:w-3/12">
            <h2 className="mb-6 text-lg font-semibold">Products</h2>

            {/* Search Input */}
            <div className="mb-4 relative">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-full border-[#D8D8D8] focus:border-theme pr-10"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-theme"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <CalculatorFilterGroup
              className="border bg-[#FAFAFA] border-[#D8D8D8] px-2 xl:px-[16px] py-[20px] rounded-[30px] sticky top-7"
              options={filteredOptions}
              selectedValue={selectedCalc}
              onValueChange={(v) => handleSelectCalc(v as CalcKey)}
            >
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <CalculatorFilterButton
                    key={opt.value}
                    label={opt.label}
                    value={opt.value}
                    active={selectedCalc === opt.value}
                    onSelect={(v) => handleSelectCalc(v as CalcKey)}
                  />
                ))
              ) : (
                <div className="text-sm text-gray-500 text-center py-4">
                  No calculators found.
                </div>
              )}
            </CalculatorFilterGroup>
          </aside>

          <section className="input-below md:w-7/12 lg:w-8/12 xl:w-9/12">
            <h2 className="mb-6 text-lg font-semibold">Input Below:</h2>
            {renderCalculator()}
          </section>
        </div>
      </div>

      {isAddItemOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsAddItemOpen(false)}
        />
      )}

      <div
        className={`fixed overflow-y-auto top-0 right-0 h-full w-full max-w-2xl xl:max-w-3xl bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isAddItemOpen ? "translate-x-0" : "translate-x-full"
        }`}
        data-lenis-prevent
      >
        <div className="flex items-center justify-between border-b border-[#e2e2e2] px-4 py-2 mt-20 xl:mt-0">
          <h3 className="text-lg font-semibold">Add item</h3>
          <button
            type="button"
            onClick={() => setIsAddItemOpen(false)}
            className="text-theme cursor-pointer"
          >
            <X />
          </button>
        </div>

        <div
          className="px-3 py-2 overflow-y-auto h-[calc(100%-14rem)]"
          data-lenis-prevent
        >
          <div ref={pdfRef}>
            <ListItem />
          </div>
        </div>

        <div className="px-4">
          <p className="border-b border-black inline-block pb-1">
            Enter your name, phone number and ZIP code to receive a quotation.
          </p>
          <div className="grid gap-3 grid-cols-3 mt-3">
            <div className="grid-item flex flex-col gap-1">
              <Label className="text-sm">
                Full Name: <span className="text-theme">*</span>
              </Label>
              <Input
                type="text"
                placeholder="Enter your name"
                value={fullName}
                onChange={(e) => handleFullNameChange(e.target.value)}
                minLength={2}
                maxLength={100}
                required
                className={`h-[30px] focus:shadow-[0px] w-full rounded-[5px] border ${
                  errors.fullName
                    ? "border-theme focus:border-theme"
                    : "border-[#D8D8D8]"
                }`}
              />
              {errors.fullName && (
                <span className="text-xs text-red-500">{errors.fullName}</span>
              )}
            </div>
            <div className="grid-item flex flex-col gap-1">
              <Label className="text-sm">
                Zip Code: <span className="text-red-500">*</span>
              </Label>
              <Input
                type="text"
                placeholder="560088"
                value={zipCode}
                onChange={(e) => handleZipCodeChange(e.target.value)}
                minLength={4}
                maxLength={10}
                required
                className={`h-[30px] focus:shadow-[0px] w-full rounded-[5px] border ${
                  errors.zipCode
                    ? "border-red-500 focus:border-red-500"
                    : "border-[#D8D8D8]"
                }`}
              />
              {errors.zipCode && (
                <span className="text-xs text-red-500">{errors.zipCode}</span>
              )}
            </div>
            <div className="grid-item flex flex-col gap-1">
              <Label className="text-sm">
                Phone: <span className="text-red-500">*</span>
              </Label>
              <Input
                type="tel"
                placeholder="+91 9876543210"
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                minLength={10}
                maxLength={20}
                required
                className={`h-[30px] focus:shadow-[0px] w-full rounded-[5px] border ${
                  errors.phone
                    ? "border-red-500 focus:border-red-500"
                    : "border-[#D8D8D8]"
                }`}
              />
              {errors.phone && (
                <span className="text-xs text-red-500">{errors.phone}</span>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-4 py-4">
            <ThemeButton
              size="md"
              onClick={handleRequestQuotation}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Request For Quotation"}
            </ThemeButton>
            <ThemeButton
              variant="outline"
              size="md"
              onClick={handleDownloadPDF}
              className="text-theme border-theme hover:bg-theme hover:text-white cursor-pointer"
            >
              Download PDF
            </ThemeButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalculatorOrg: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading calculator...</div>}>
      <CalculatorContent />
    </Suspense>
  );
};

export default CalculatorOrg;
