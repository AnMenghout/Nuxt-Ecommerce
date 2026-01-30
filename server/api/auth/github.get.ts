import db from "@/utils/db";
import { sanitizeUser } from "@/server/utils/auth"; // Ensure path is correct

export default defineOAuthGitHubEventHandler({
  config: {
    emailRequired: true,
  },
  async onSuccess(event, { user }) {
    // 1. Find or Create the User by email
    let currentUser = await db.user.findUnique({
      where: { email: user.email },
    });

    if (!currentUser) {
      currentUser = await db.user.create({
        data: {
          email: user.email,
          name: user.name,
          avatarUrl: user.avatar_url,
        },
      });
    }

    // 2. Check for existing OAuth link using the UNIQUE composite key
    const existingOAuthAccount = await db.oauthAccount.findUnique({
      where: {
        providerId_providerUserId: {
          providerId: "github",
          providerUserId: user.id + "",
        },
      },
    });

    // 3. If this GitHub ID isn't linked to anyone yet, link it to the currentUser
    if (!existingOAuthAccount) {
      await db.oauthAccount.create({
        data: {
          userId: currentUser.id,
          providerId: "github",
          providerUserId: user.id + "",
        },
      });
    }

    // 4. Sanitize and set session
    const transformedUser = sanitizeUser(currentUser);

    if (transformedUser) {
      await setUserSession(event, {
        user: transformedUser,
      });
    }

    return sendRedirect(event, "/");
  },
  onError(event, error) {
    console.error("GitHub OAuth Error:", error);
    return sendRedirect(event, "/");
  },
});
