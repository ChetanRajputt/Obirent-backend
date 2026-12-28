import * as yup from "yup";
import "../helpers/validation.helper.js";

const email = yup.string().trim().lowercase().email().required();

export const registerSchema = yup.object({
  body: yup
    .object({
      name: yup.string().trim().min(2).max(60).required(),
      email,
      phone: yup
        .string()
        .trim()
        .matches(/^[6-9]\d{9}$/, "Phone must be a valid 10-digit mobile number")
        .required(),
      password: yup
        .string()
        .min(8)
        .max(72)
        .matches(/[A-Za-z]/, "Password must include a letter")
        .matches(/\d/, "Password must include a number")
        .required(),
    })
    .required(),
});

export const loginSchema = yup.object({
  body: yup
    .object({
      email,
      password: yup.string().required(),
    })
    .required(),
});

export type RegisterInput = yup.InferType<typeof registerSchema>["body"];
export type LoginInput = yup.InferType<typeof loginSchema>["body"];