import { ConversationNotFoundError } from "@/errors/conversations.error";
import prisma from "@/lib/prisma";

type CreateMessageParams = {
  conversationId: string;
  role: "USER" | "ASSISTANT";
  content: string;
};

export async function createMessage({
  conversationId,
  role,
  content,
}: CreateMessageParams) {
  // find conversation
  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
  });
  if (!conversation) {
    throw new ConversationNotFoundError();
  }

  return prisma.message.create({ data: { conversationId, role, content } });
}
