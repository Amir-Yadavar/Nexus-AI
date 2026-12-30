import { AIServiceError } from "@/errors/ai.error";
import OpenAI from "openai";

export type AIMessage = {
  role: "user" | "assistant";
  content: string;
};

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export async function generateAIResponse(messages: AIMessage[]) {
  try {
    const completion = await client.chat.completions.create({
      model: "openrouter/free",
      messages,
    });

    const content = completion.choices[0]?.message?.content;

    if (typeof content !== "string" || !content.trim()) {
      throw new Error("AI returned an empty response");
    }

    return content;
  } catch (error) {
    console.error("OpenRouter request failed:", error);

    throw new AIServiceError();
  }
}
