import * as yup from "yup";

// "body.categoryId" -> "Category id"
const label = (path: string): string => {
  const field = path.split(".").pop() ?? path;
  const words = field.replace(/([A-Z])/g, " $1").trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

yup.setLocale({
  mixed: {
    required: ({ path }) => `${label(path)} is required`,
    notType: ({ path }) => `${label(path)} is invalid`,
    oneOf: ({ path }) => `${label(path)} is invalid`,
  },
  string: {
    min: ({ path, min }) => `${label(path)} must be at least ${min} characters`,
    max: ({ path, max }) => `${label(path)} must be at most ${max} characters`,
    email: ({ path }) => `${label(path)} must be a valid email address`,
  },
  number: {
    min: ({ path, min }) => `${label(path)} must be at least ${min}`,
    max: ({ path, max }) => `${label(path)} must be at most ${max}`,
    positive: ({ path }) => `${label(path)} must be greater than 0`,
    integer: ({ path }) => `${label(path)} must be a whole number`,
  },
});

const OBJECT_ID = /^[a-f\d]{24}$/i;

export const objectIdSchema = (fieldName = "Id") =>
  yup
    .string()
    .typeError(`${fieldName} is invalid`)
    .matches(OBJECT_ID, `${fieldName} is invalid`)
    .required(`${fieldName} is required`);
