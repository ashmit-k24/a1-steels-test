import * as Yup from "yup";

export const enquireSchema = Yup.object().shape({
  firstName: Yup.string()
    .trim()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),
  phone: Yup.string()
    .trim()
    .matches(
      /^[\d\+\-\(\)\s]{10,20}$/,
      "Enter a valid phone number (10-15 digits)",
    )
    .test(
      "phone-digits",
      "Enter a valid phone number (10-15 digits)",
      (value) => {
        if (!value) return false;
        const digits = value.replace(/[\s\-\(\)\+]/g, "");
        return /^\d{10,15}$/.test(digits);
      },
    )
    .required("Phone number is required"),
  zipCode: Yup.string()
    .trim()
    .matches(/^\d{1,6}$/, "Enter a valid zip code with up to 6 digits")
    .required("Zip code is required"),
  message: Yup.string()
    .trim()
    .max(1000, "Message must be less than 1000 characters"),
});
