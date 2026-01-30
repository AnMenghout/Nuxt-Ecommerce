import { productSchema } from "@/utils/validation";
import db from "@/utils/db";

export default defineEventHandler(async (event) => {
  await requireUserSession(event);
  const session = await getUserSession(event);

  if (session.user?.role !== "ADMIN") {
    throw createError({
      statusCode: 401,
      statusMessage: "Unauthorized. You don't have admin access",
    });
  }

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

  await db.product.update({
    where: {
      id: event.context.params?.productId,
    },
    data: {
      name,
      price,
      categoryId,
      colorId,
      sizeId,
      images: {
        deleteMany: {},
      },
      isArchived,
      isFeatured,
      userId: session.user.id,
    },
  });

  const updateProduct = await db.product.update({
    where: {
      id: event.context.params?.productId,
    },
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

  return updateProduct;
});
