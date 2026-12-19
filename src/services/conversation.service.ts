import prisma from "@/lib/prisma";

export async function createConversation(userId: string, content: string) {
  return prisma.conversation.create({
    data: {
      userId,
      title: content.trim().slice(0, 40),
      messages: { create: { role: "USER", content } },
    },
    include: {
      messages: true,
    },
  });
}
