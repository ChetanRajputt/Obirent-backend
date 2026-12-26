import * as yup from "yup";

const emailSchema = yup.string().trim().lowercase().email().max(254).required();
const passwordSchema = yup
  .string()
  .min(8)
  .max(128)
  .matches(/[A-Za-z]/, "Password must include at least one letter")
  .matches(/\d/, "Password must include at least one number")
  .required();

export const registerSchema = yup.object({
  body: yup
    .object({
      name: yup.string().trim().min(2).max(60).required(),
      email: emailSchema,
      phone: yup.string().trim().matches(/^[6-9]\d{9}$/).required(),
      password: passwordSchema,
    })
    .required(),
});

export const loginSchema = yup.object({
  body: yup
    .object({
      email: emailSchema,
      password: yup.string().max(128).required(),
    })
    .required(),
});
