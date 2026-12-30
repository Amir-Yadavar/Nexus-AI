import { AIServiceError } from "@/errors/ai.error";
import { ConversationNotFoundError } from "@/errors/conversations.error";
import { sendMessage } from "@/services/chat.service";
import { getMessagesByConversationId } from "@/services/message.service";
import { formattedMessagesForLLM } from "@/utils/format-messages";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { conversationId, content, userId } = await req.json();

    // Validate content
    if (typeof content !== "string" || !content.trim()) {
      return NextResponse.json(
        { message: "Valid content is required" },
        { status: 400 },
      );
    }

    // Validate userId
    if (typeof userId !== "string" || !userId.trim()) {
      return NextResponse.json(
        { message: "Valid userId is required" },
        { status: 400 },
      );
    }

    // Validate optional conversationId
    if (
      conversationId !== undefined &&
      (typeof conversationId !== "string" || !conversationId.trim())
    ) {
      return NextResponse.json(
        { message: "Invalid conversationId" },
        { status: 400 },
      );
    }

    const result = await sendMessage({
      userId,
      conversationId,
      content: content.trim(),
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ConversationNotFoundError) {
      return NextResponse.json({ message: error.message }, { status: 404 });
    }
    if (error instanceof AIServiceError) {
      return NextResponse.json({ message: error.message }, { status: 503 });
    }

    console.error("Send message failed:", error);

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

    const formattedMessages = formattedMessagesForLLM(messages);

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
