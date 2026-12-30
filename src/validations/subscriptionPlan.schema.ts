import * as yup from "yup";

const objectIdPattern = /^[a-f\d]{24}$/i;

const planFields = {
  name: yup.string().trim().min(2).max(80).required(),
  description: yup.string().trim().max(500).required(),
  price: yup.number().min(0).required(),
  durationDays: yup.number().integer().min(1).required(),
  listingLimit: yup.number().integer().min(1).required(),
  isActive: yup.boolean().required(),
};

export const subscriptionPlanSchema = yup.object({
  body: yup.object(planFields).required(),
});

export const subscriptionPlanIdSchema = yup.object({
  params: yup.object({ id: yup.string().matches(objectIdPattern, "Id is invalid").required() }).required(),
});
