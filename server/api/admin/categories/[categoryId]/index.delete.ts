import db from "@/utils/db";

export default defineEventHandler(async (event) => {
  await requireUserSession(event);

  const session = await getUserSession(event);

  if (session.user && session.user.role === "ADMIN") {
    const category = await db.category.delete({
      where: {
        id: event.context.params?.categoryId,
      },
    });
    return category;
  } else {
    throw createError({
      statusCode: 401,
      statusMessage: "unauthorzed. you don't have admin access",
    });
  }
  return null;
});
