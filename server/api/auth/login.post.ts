import { registerSchema } from "@/utils/validation";
import db from "@/utils/db";

export default defineEventHandler(async (event) => {
  const { email, password, name } = await readValidatedBody(event, (body) =>
    registerSchema.parse(body)
  );

  const existingUser = await db.user.findUnique({
    where: { email },
  });

  if (!existingUser) {
    throw createError({
      statusCode: 400,
      statusMessage: "User Not Found.",
    });
  }

  if (!existingUser.hashedPassword) {
    const connectedOAuthAccount = await db.oauthAccount.findFirst({
      where: { userId: existingUser.id },
    });

    if (connectedOAuthAccount) {
      const oAuthProvider = connectedOAuthAccount.providerId;
      throw createError({
        statusCode: 400,
        statusMessage: `Account connected with ${oAuthProvider}. Please use ${oAuthProvider} to login.`,
      });
    }
  }

  if (existingUser.hashedPassword) {
    const isPasswordValid = await verifyPassword(
      existingUser.hashedPassword,
      password
    );
    if (!isPasswordValid) {
      throw createError({
        statusCode: 400,
        statusMessage: "Invalid password.",
      });
    }
  }

  const transformedUser = sanitizeUser(existingUser);

  if (transformedUser) {
    await setUserSession(event, {
      user: transformedUser,
    });
  }
  return transformedUser;
});
