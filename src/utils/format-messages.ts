import { MessageRole } from "@/generated/prisma/enums";

type Message = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt:Date;
  conversationId:string
};

export function formattedMessagesForLLM(messages: Message[]) {
  return messages.map((message) => ({
    role: message.role === "USER" ? "user" : "assistant",
    content: message.content,
  }));
}
