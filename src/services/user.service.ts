import { UserAlreadyExistsError, UserNotFoundById } from "@/errors/users.error";
import prisma from "@/lib/prisma";


// create new user
export async function createUser(name: string, email: string) {
  // find if user with the same email already exists
  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    throw new UserAlreadyExistsError();
  }

  return prisma.user.create({ data: { name, email } });
}

// get user by email
export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}
export async function getUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export async function updateUser(id: string, name: string, email: string) {
  // if user with id does not exist, throw error
  const existingUser = await prisma.user.findUnique({ where: { id } });
  if (!existingUser) {
    throw new UserNotFoundById();
  }
  return prisma.user.update({ where: { id }, data: { name, email } });
}

export async function deleteUser(id: string) {
  // if user with id does not exist, throw error
  const existingUser = await prisma.user.findUnique({ where: { id } });
  if (!existingUser) {
    throw new UserNotFoundById();
  }
  return prisma.user.delete({ where: { id } });
}
