import { productSchema } from "@/utils/validation";
import db from "@/utils/db";

export default defineEventHandler(async (event) => {
  await requireUserSession(event);

  const session = await getUserSession(event);

  if (session.user && session.user.role === "ADMIN") {
    const {
      name,
      categoryId,
      sizeId,
      colorId,
      image,
      price,
      isArchived,
      isFeatured,
    } = await readValidatedBody(event, (body) => productSchema.parse(body));
    const product = await db.product.create({
      data: {
        name,
        price,
        categoryId,
        colorId,
        sizeId,
        images: {
          createMany: {
            data: [...image.map((img) => img)],
          },
        },
        isArchived,
        isFeatured,
        userId: session.user.id,
      },
    });
    return product;
  } else {
    throw createError({
      statusCode: 401,
      statusMessage: "unauthorzed. you don't have admin access",
    });
  }
  return null;
});
