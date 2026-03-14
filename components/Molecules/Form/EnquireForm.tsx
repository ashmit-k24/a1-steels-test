"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { enquireSchema } from "@/validations/enquireSchema";
import { useFormik } from "formik";
import { Clock3, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import * as React from "react";

/* ---------------------------- EnquireForm Card ---------------------------- */

function EnquireFormCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-[#e7e2d8] bg-[linear-gradient(180deg,#ffffff_0%,#fcfaf6_100%)] p-5 shadow-[0_20px_60px_rgba(88,69,44,0.08)] md:p-7",
        className,
      )}
      {...props}
    />
  );
}

function EnquireFormContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("space-y-4 pb-7", className)} {...props} />;
}

function EnquireFormFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col", className)} {...props} />;
}

type EnquireFormInputProps = React.ComponentProps<typeof Input>;
const EnquireFormInput = React.forwardRef<
  HTMLInputElement,
  EnquireFormInputProps
>(({ className, ...props }, ref) => {
  return (
    <Input
      ref={ref}
      className={cn(
        "h-12 rounded-2xl border border-[#ddd6c8] bg-white px-4 text-[15px] font-normal text-[#2d2a26] placeholder:text-[#9d9485] shadow-none transition-colors focus:border-[#c59d5f] focus-visible:ring-2 focus-visible:ring-[#ead7b7]",
        className,
      )}
      {...props}
    />
  );
});
EnquireFormInput.displayName = "EnquireFormInput";

export default function EnquireForm() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      phone: "",
      zipCode: "",
      message: "",
    },
    validationSchema: enquireSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await fetch("/api/enquiry", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: values.fullName.trim(),
            phone: values.phone.trim(),
            zipCode: values.zipCode.trim(),
            message: values.message.trim(),
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          toast.error(data.error || "Failed to submit enquiry");
          return;
        }

        toast.success("Enquiry submitted successfully");
        resetForm();
      } catch (error) {
        console.error("Enquiry submit error:", error);
        toast.error("Something went wrong. Please try again.");
      }
    },
  });

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value
      .replace(/[^0-9\+\-\(\)\s]/g, "")
      .slice(0, 20);
    formik.setFieldValue("phone", cleaned);
  };

  const handleZipCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, "").slice(0, 6);
    formik.setFieldValue("zipCode", cleaned);
  };

  const getFieldError = (field: keyof typeof formik.values) =>
    formik.touched[field] && formik.errors[field] ? formik.errors[field] : null;

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = await formik.validateForm();

    if (Object.keys(errors).length > 0) {
      formik.setTouched({
        fullName: true,
        phone: true,
        zipCode: true,
        message: true,
      });

      const firstError = Object.values(errors)[0];
      toast.warning(firstError || "Please fix the errors in the form");
      return;
    }

    await formik.submitForm();
  };

  return (
    <EnquireFormCard>
      <div className="pointer-events-none absolute inset-x-6 top-0 h-40 rounded-full bg-[radial-gradient(circle_at_top,rgba(197,157,95,0.16),transparent_68%)]" />
      <div className="relative mb-6 space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#eadfcd] bg-[#fbf6ed] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6a3f]">
          <MessageCircle className="h-3.5 w-3.5" />
          Quick Enquiry
        </div>

        <div className="space-y-2">
          <h3 className="text-[28px] font-semibold leading-tight text-[#2f2a24] md:text-[34px]">
            Tell us what you need and we&apos;ll get back quickly.
          </h3>
          <p className="max-w-xl text-sm leading-6 text-[#6f675d] md:text-[15px]">
            Share your requirement in a few details. Our team will review it and
            connect with the right solution.
          </p>
        </div>
      </div>

      <form onSubmit={handleFormSubmit} noValidate>
        <EnquireFormContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label
                htmlFor="fullName"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7c7468]"
              >
                Full Name
              </Label>
              <EnquireFormInput
                id="fullName"
                name="fullName"
                maxLength={50}
                placeholder="Enter your full name"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                disabled={formik.isSubmitting}
                required
                className={cn(
                  getFieldError("fullName")
                    ? "border-red-400 focus:border-red-400 focus-visible:ring-red-100"
                    : "",
                )}
              />
              {getFieldError("fullName") && (
                <p className="mt-1 text-xs text-red-500">
                  {getFieldError("fullName")}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="PhoneNumber"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7c7468]"
              >
                Phone Number
              </Label>
              <EnquireFormInput
                id="PhoneNumber"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={formik.values.phone}
                onChange={handlePhoneChange}
                onBlur={formik.handleBlur}
                disabled={formik.isSubmitting}
                required
                className={cn(
                  getFieldError("phone")
                    ? "border-red-400 focus:border-red-400 focus-visible:ring-red-100"
                    : "",
                )}
              />
              {getFieldError("phone") && (
                <p className="mt-1 text-xs text-red-500">
                  {getFieldError("phone")}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="zipCode"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7c7468]"
              >
                Zip Code
              </Label>
              <EnquireFormInput
                id="zipCode"
                name="zipCode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="6-digit zip code"
                value={formik.values.zipCode}
                onChange={handleZipCodeChange}
                onBlur={formik.handleBlur}
                disabled={formik.isSubmitting}
                required
                className={cn(
                  getFieldError("zipCode")
                    ? "border-red-400 focus:border-red-400 focus-visible:ring-red-100"
                    : "",
                )}
              />
              {getFieldError("zipCode") && (
                <p className="mt-1 text-xs text-red-500">
                  {getFieldError("zipCode")}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="message"
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7c7468]"
            >
              Message
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell us about your requirement, quantity, location, or anything else that helps."
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={formik.isSubmitting}
              className={cn(
                "min-h-[140px] rounded-[22px] border border-[#ddd6c8] bg-white px-4 py-3 text-[15px] text-[#2d2a26] placeholder:text-[#9d9485] shadow-none transition-colors focus:border-[#c59d5f] focus-visible:ring-2 focus-visible:ring-[#ead7b7]",
                getFieldError("message")
                  ? "border-red-400 focus:border-red-400 focus-visible:ring-red-100"
                  : "",
              )}
            />
            {getFieldError("message") && (
              <p className="mt-1 text-xs text-red-500">
                {getFieldError("message")}
              </p>
            )}
          </div>
        </EnquireFormContent>

        <EnquireFormFooter className="gap-4 border-t border-[#efe6d8] pt-5">
          <p className="text-sm leading-6 text-[#766d62]">
            Your enquiry is reviewed by our team and shared with the right
            department for a quicker response.
          </p>
          <ThemeButton
            type="submit"
            disabled={formik.isSubmitting}
            className="h-12 w-full rounded-full text-base font-medium cursor-pointer md:w-[220px]"
          >
            {formik.isSubmitting ? "Submitting..." : "Submit Enquiry"}
          </ThemeButton>
        </EnquireFormFooter>
      </form>
    </EnquireFormCard>
  );
}
