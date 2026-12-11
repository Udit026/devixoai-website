// Contact form ke data ki validation.
// IMPORTANT: ye values frontend (src/pages/Contact.jsx + src/data/products.js) se EXACT match honi chahiye.
// Frontend mein dropdown ka koi option badlo to yahan aur sql/schema.sql mein bhi badlo.
import { z } from "zod";

export const SERVICES = ["AI & automation", "Software development", "Product demo", "Technology consulting", "Other"];
export const BUDGETS = ["Exploring", "Range agreed", "Prefer to discuss"];
// export const PRODUCTS = ["clicknshare", "net2school", "kiddy-wallet"]; // purana (Kiddy Wallet ke saath)
export const PRODUCTS = ["clicknshare", "net2school", "school-management"]; // "kiddy-wallet" commented out

// Optional field: khaali string ("") ko null maan lo
const optional = (max) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer.`)
    .optional()
    .nullable()
    .transform((v) => (v ? v : null));

const optionalEnum = (values) =>
  z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || values.includes(v), "Invalid option.");

export const inquirySchema = z.object({
  name: z.string({ required_error: "Please complete this field." }).trim().min(1, "Please complete this field.").max(120, "Must be 120 characters or fewer."),
  email: z.string({ required_error: "Please complete this field." }).trim().min(1, "Please complete this field.").max(254).email("Enter a valid email address."),
  company: optional(160),
  phone: optional(40),
  service: z.enum(SERVICES, { errorMap: () => ({ message: "Please select a valid service." }) }),
  product: optionalEnum(PRODUCTS),
  budget: optionalEnum(BUDGETS),
  description: z.string({ required_error: "Please complete this field." }).trim().min(1, "Please complete this field.").max(5000, "Must be 5000 characters or fewer."),
});
