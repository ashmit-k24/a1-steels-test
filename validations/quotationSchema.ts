import * as Yup from "yup";

export const quotationSchema = Yup.object().shape({
  fullName: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .required("Full name is required"),
  zipCode: Yup.string()
    .trim()
    .matches(
      /^[a-zA-Z0-9\s\-]{4,10}$/,
      "Enter a valid ZIP code (4-10 characters)",
    )
    .required("ZIP code is required"),
  phone: Yup.string()
    .trim()
    .matches(
      /^[\d\+\-\(\)\s]{10,20}$/,
      "Enter a valid phone number (10-15 digits)",
    )
    .test(
      "min-digits",
      "Enter a valid phone number (10-15 digits)",
      (value) => {
        if (!value) return false;
        const digits = value.replace(/[\s\-\(\)\+]/g, "");
        return /^\d{10,15}$/.test(digits);
      },
    )
    .required("Phone number is required"),
});
