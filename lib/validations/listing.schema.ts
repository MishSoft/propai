import { z } from "zod";

const imageUrlSchema = z
  .string()
  .trim()
  .url("Invalid image URL")
  .max(2048, "Image URL is too long")
  .refine(
    (url) => url.startsWith("https://") || url.startsWith("http://"),
    "Image URL must use http or https",
  );

export const createListingSchema = z.object({
  city: z.string().trim().min(1, "City is required").max(100),
  street: z.string().trim().min(1, "Street is required").max(150),
  price: z.coerce
    .number()
    .finite("Price must be a valid number")
    .min(0, "Price cannot be negative")
    .max(1_000_000_000, "Price is too high")
    .transform((val) => Math.round(val)),
  rooms: z.coerce.number().int().min(0).max(100).default(0),
  baths: z.coerce.number().int().min(0).max(100).default(0),
  sqft: z.coerce
    .number()
    .finite()
    .min(0)
    .max(1_000_000)
    .transform((val) => Math.round(val))
    .default(0),
  floor: z.coerce.number().int().min(1).max(200).default(1),
  description: z.string().trim().max(5000).default(""),
  images: z
    .array(imageUrlSchema)
    .max(20, "Maximum 20 images allowed")
    .default([]),
  category: z.string().trim().min(1).max(50).default("Sale"),
  propertyType: z.string().trim().min(1).max(50).default("Apartment"),
  condition: z.string().trim().min(1).max(50).default("New"),
});
