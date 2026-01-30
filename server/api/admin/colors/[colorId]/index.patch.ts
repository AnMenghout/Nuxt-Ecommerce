import { colorSchema } from "@/utils/validation";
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

  const { name, value } = await readValidatedBody(event, (body) =>
    colorSchema.parse(body),
  );

  const color = await db.color.update({
    where: {
      // Ensure this matches your folder name [colorId]
      id: event.context.params?.colorId,
    },
    data: { name, value },
  });

  return color;
});
