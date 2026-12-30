import { MessageRole } from "@/generated/prisma/enums";
import { AIMessage } from "@/services/ai.service";

type Message = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt:Date;
  conversationId:string
};

export function formattedMessagesForLLM(messages: Message[]): AIMessage[] {
  return messages.map((message) => ({
    role: message.role === "USER" ? "user" : "assistant",
    content: message.content,
  }));
}
