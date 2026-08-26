import { NextResponse } from "next/server";

// Placeholder endpoint. When you're ready to enable the chatbot:
// 1. Add GROQ_API_KEY and/or GEMINI_API_KEY to your environment.
// 2. Replace the body below with a call to your chosen provider,
//    building the system prompt from src/data/site.ts.
export async function POST() {
  return NextResponse.json(
    {
      reply:
        "The chatbot isn't enabled yet. Please use the contact page to reach out directly.",
    },
    { status: 200 }
  );
}
