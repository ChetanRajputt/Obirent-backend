import * as yup from "yup";

const objectIdPattern = /^[a-f\d]{24}$/i;

export const adminUserIdSchema = yup.object({
  params: yup.object({ id: yup.string().matches(objectIdPattern, "Id is invalid").required() }).required(),
});

export const updateUserBlockSchema = yup.object({
  params: yup.object({ id: yup.string().matches(objectIdPattern, "Id is invalid").required() }).required(),
  body: yup.object({ isBlocked: yup.boolean().required() }).required(),
});
