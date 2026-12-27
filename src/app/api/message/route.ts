import { ConversationNotFoundError } from "@/errors/conversations.error";
import { createConversation } from "@/services/conversation.service";
import {
  createMessage,
  getMessagesByConversationId,
} from "@/services/message.service";
import { formattedMessagesForLLM } from "@/utils/format-messages";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { conversationId, content, userId } = await req.json();
    // Validate message content
    if (typeof content !== "string" || !content.trim()) {
      return NextResponse.json(
        { message: "Valid content is required" },
        { status: 400 },
      );
    }

    // First message: create a new conversation
    if (conversationId === undefined) {
      if (typeof userId !== "string" || !userId.trim()) {
        return NextResponse.json(
          { message: "Valid userId is required" },
          { status: 400 },
        );
      }

      const conversation = await createConversation(userId, content.trim());
      return NextResponse.json({ conversation }, { status: 201 });
    }

    // if conversationId is empty
    if (typeof conversationId !== "string" || !conversationId.trim()) {
      return NextResponse.json(
        { message: "Valid conversationId is required" },
        { status: 400 },
      );
    }

    const message = await createMessage({
      conversationId,
      role: "USER",
      content,
    });
    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    if (error instanceof ConversationNotFoundError) {
      return NextResponse.json({ message: error.message }, { status: 404 });
    }
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const conversationId = req.nextUrl.searchParams.get("conversationId");

    // if conversationId is null
    if (!conversationId) {
      return NextResponse.json(
        { message: "conversationId is required .." },
        { status: 400 },
      );
    }

    const messages = await getMessagesByConversationId(conversationId);

    const formattedMessages = formattedMessagesForLLM(messages)

    return NextResponse.json(formattedMessages, { status: 200 });
  } catch (error) {
    if (error instanceof ConversationNotFoundError) {
      return NextResponse.json({ message: error.message }, { status: 404 });
    }
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
