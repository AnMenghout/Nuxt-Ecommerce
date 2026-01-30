import { type User } from "@prisma/client";
import ts from "typescript";

// export const sanitizeUser = (user: User) => {
//   if (!user) return null;

//   const { hashedPassword, ...userWithoutPassword } = user;

//   return userWithoutPassword;
// };

export const sanitizeUser = (user: User) => {
  if (!user) return null;

  // @ts-ignore
  delete user.hashedPassword;

  return user;
};
