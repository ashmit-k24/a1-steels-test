import * as Yup from "yup";

export const enquireSchema = Yup.object().shape({
  fullName: Yup.string()
    .trim()
    .matches(/^[^0-9]*$/, "Full name should not contain numbers")
    .max(50, "Full name must be 50 characters or less")
    .required("Full name is required"),
  phone: Yup.string()
    .trim()
    .matches(/^\d{10}$/, "Please enter a 10-digit numeric phone number.")
    .required("Phone number is required"),
  zipCode: Yup.string()
    .trim()
    .matches(/^\d{6}$/, "Please enter a 6-digit zip code.")
    .required("Zip code is required"),
  message: Yup.string()
    .trim()
    .max(1000, "Message must be less than 1000 characters"),
});
