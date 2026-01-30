import type { Category, Color, Image, Product, Size } from "@prisma/client";

export type APIError = {
  statusCode: number;
  statusMessage: string;
  message: string;
  data?: Record<string, string>;
};

export type RouteParams = {
  categoryId: string;
  colorId: string;
  productId: string;
  sizeId: string;
};
export type SafeProduct = Product & {
  category: Category;
  color: Color;
  images: Image[];
  size: Size;
};

export type GraphData = {
  name: string;
  total: number;
};
