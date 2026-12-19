import { createConversation } from "@/services/conversation.service";
import { getUserById } from "@/services/user.service";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { userId, content } = await req.json();
    //   find user by userId
    const user = await getUserById(userId);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    //   if content is empty
    if (typeof content !== "string" || !content.trim()) {
      return NextResponse.json(
        { message: "Valid content is required" },
        { status: 400 },
      );
    }

    const conversation = await createConversation(userId, content);
    return NextResponse.json(
      { message: "Conversation created successfully", conversation },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating conversation:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
