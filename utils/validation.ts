import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(255)
    .default("")
    .optional(),
});

export const categorySchema = z.object({
  name: z.string().min(1, { message: "Category name is required" }),
});

export const colorSchema = z.object({
  name: z.string().min(1, { message: "Color name is required" }),
  value: z
    .string()
    .min(1, { message: "Color code is required" })
    .default("#000000"),
});

export const sizeSchema = z.object({
  name: z.string().min(1, { message: "Size name is required" }),
  value: z.string().min(1, { message: "Size code is required" }),
});

export const productSchema = z.object({
  name: z.string().min(1, { message: "Product Name is required" }),
  image: z
    .object({ url: z.string() })
    .array()
    .min(1, { message: "Product Image is required" }),
  price: z.coerce.number().min(1, { message: "Product Price is required" }),
  categoryId: z.string().min(1, { message: "Product Category is required" }),
  colorId: z.string().min(1, { message: "Product Color is required" }),
  sizeId: z.string().min(1, { message: "Product Size is required" }),
  isFeatured: z.boolean().default(false).optional(),
  isArchived: z.boolean().default(false).optional(),
});
