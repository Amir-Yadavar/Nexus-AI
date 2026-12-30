import { generateAIResponse } from "./ai.service";
import { createConversation } from "./conversation.service";
import { createMessage, getMessagesByConversationId } from "./message.service";
import { formattedMessagesForLLM } from "@/utils/format-messages";

type SendMessageInput = {
  userId: string;
  conversationId?: string;
  content: string;
};

export async function sendMessage(input: SendMessageInput) {
  let conversationId = input.conversationId;

  // Step 1: Save user message
  if (!conversationId) {
    const conversation = await createConversation(
      input.userId,
      input.content.trim(),
    );

    conversationId = conversation.id;
  } else {
    await createMessage({
      conversationId,
      role: "USER",
      content: input.content.trim(),
    });
  }

  // Step 2: Get conversation history
  const conversationHistory = await getMessagesByConversationId(conversationId);

  // Step 3: Format messages for LLM
  const formattedMessages = formattedMessagesForLLM(conversationHistory);

  // Step 4: Generate AI response
  const aiResponse = await generateAIResponse(formattedMessages);

  //  step 5: Save AI response
  const assistantMessage = await createMessage({
    conversationId,
    role: "ASSISTANT",
    content: aiResponse,
  });

  return {
    conversationId,
    assistantMessage,
  };
}
