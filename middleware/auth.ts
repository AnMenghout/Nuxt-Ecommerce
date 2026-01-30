export default defineNuxtRouteMiddleware(async () => {
  const { user } = useUserSession();

  // If the user is not authenticated, redirect to login
  if (!user.value) {
    return navigateTo("/auth/login");
  }
});
