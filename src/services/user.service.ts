import prisma from "@/lib/prisma";

export async function createUser(name: string, email: string) {
    // find if user with the same email already exists
  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  return prisma.user.create({ data: { name, email } });
}
