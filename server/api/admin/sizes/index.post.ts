import { sizeSchema } from "@/utils/validation";
import db from "@/utils/db";

export default defineEventHandler(async (event) => {
  await requireUserSession(event);

  const session = await getUserSession(event);

  if (session.user && session.user.role === "ADMIN") {
    const { name, value } = await readValidatedBody(event, (body) =>
      sizeSchema.parse(body),
    );

    const size = await db.size.create({
      data: {
        name,
        value,
        userId: session.user.id,
      },
    });
    return size;
  } else {
    throw createError({
      statusCode: 401,
      statusMessage: "unauthorzed. you don't have admin access",
    });
  }
  return null;
});
