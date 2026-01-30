import { registerSchema } from "@/utils/validation";
import db from "@/utils/db";

export default defineEventHandler(async (event) => {
  const { email, password, name } = await readValidatedBody(event, (body) =>
    registerSchema.parse(body)
  );

  const existingUser = await db.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw createError({
      statusCode: 400,
      statusMessage: "User with this email already exists.",
    });
  }

  const hashedPassword = await hashPassword(password);

  const user = await db.user.create({
    data: {
      email,
      hashedPassword,
      name,
    },
  });

  const transformedUser = sanitizeUser(user);

  if (transformedUser) {
    await setUserSession(event, {
      // @ts-ignore
      user: transformedUser,
    });
  }
  return transformedUser;
});
