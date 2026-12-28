import OpenAI from "openai";

type AIMessage = {
  role: "user" | "assistant";
  content: string;
};

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export async function generateAIResponse(
  messages: AIMessage[]
) {
  const completion = await client.chat.completions.create({
    model: "openrouter/free",
    messages,
  });

  return completion.choices[0]?.message?.content;
}