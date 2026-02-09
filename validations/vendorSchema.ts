import * as Yup from "yup";

export const vendorSchema = Yup.object().shape({
  dealerName: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .required("Dealer name is required"),
  mobile: Yup.string()
    .trim()
    .matches(/^\d{10}$/, "Enter a valid 10-digit mobile number")
    .required("Mobile number is required"),
  city: Yup.string()
    .trim()
    .min(2, "City must be at least 2 characters")
    .required("City is required"),
  gst: Yup.string()
    .trim()
    .test("gst-format", "Enter a valid 15-character GST number", (value) => {
      if (!value || value.length === 0) return true;
      return /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/.test(
        value.toUpperCase(),
      );
    }),
});
