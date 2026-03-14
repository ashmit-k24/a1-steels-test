"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import { enquireSchema } from "@/validations/enquireSchema";
import { useFormik } from "formik";
import { toast } from "sonner";
import * as React from "react";

/* ---------------------------- EnquireForm Card ---------------------------- */

function EnquireFormCard({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("", className)} {...props} />;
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
        "h-[45px] rounded-[5px] bg-[#f7f8f90d] border-[#D8D8D8] focus:shadow-[0px] shadow-[0px] text-[16px] font-normal",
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
      firstName: "",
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
            firstName: values.firstName.trim(),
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
        firstName: true,
        phone: true,
        zipCode: true,
        message: true,
      });

      return;
    }

    formik.handleSubmit();
  };

  return (
    <EnquireFormCard>
      <form onSubmit={handleFormSubmit} noValidate>
        <EnquireFormContent>
          <div className="space-y-2">
            <Label htmlFor="firstName" className="">
              First name
            </Label>
            <EnquireFormInput
              id="firstName"
              name="firstName"
              maxLength={50}
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={formik.isSubmitting}
              required
              className={cn(
                getFieldError("firstName")
                  ? "border-red-500 focus:border-red-500"
                  : "",
              )}
            />
            {getFieldError("firstName") && (
              <p className="text-red-500 text-xs mt-1">
                {getFieldError("firstName")}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="PhoneNumber" className="">
              Phone Number
            </Label>
            <EnquireFormInput
              id="PhoneNumber"
              name="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={formik.values.phone}
              onChange={handlePhoneChange}
              onBlur={formik.handleBlur}
              disabled={formik.isSubmitting}
              required
              className={cn(
                getFieldError("phone")
                  ? "border-red-500 focus:border-red-500"
                  : "",
              )}
            />
            {getFieldError("phone") && (
              <p className="text-red-500 text-xs mt-1">
                {getFieldError("phone")}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="zipCode" className="">
              Zip Code
            </Label>
            <EnquireFormInput
              id="zipCode"
              name="zipCode"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter zip code"
              value={formik.values.zipCode}
              onChange={handleZipCodeChange}
              onBlur={formik.handleBlur}
              disabled={formik.isSubmitting}
              required
              className={cn(
                getFieldError("zipCode")
                  ? "border-red-500 focus:border-red-500"
                  : "",
              )}
            />
            {getFieldError("zipCode") && (
              <p className="text-red-500 text-xs mt-1">
                {getFieldError("zipCode")}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="">
              Message
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder="How can we help?"
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={formik.isSubmitting}
              className={cn(
                "min-h-[120px] rounded-[5px] bg-[#f7f8f90d] border-[#D8D8D8] focus:shadow-[0px] shadow-[0px]",
                getFieldError("message")
                  ? "border-red-500 focus:border-red-500"
                  : "",
              )}
            />
            {getFieldError("message") && (
              <p className="text-red-500 text-xs mt-1">
                {getFieldError("message")}
              </p>
            )}
          </div>
        </EnquireFormContent>

        <EnquireFormFooter>
          <ThemeButton
            type="submit"
            disabled={formik.isSubmitting}
            className="rounded-[48px]  w-[160px] text-base font-medium cursor-pointer "
          >
            {formik.isSubmitting ? "Submitting..." : "Submit Enquiry"}
          </ThemeButton>
        </EnquireFormFooter>
      </form>
    </EnquireFormCard>
  );
}
