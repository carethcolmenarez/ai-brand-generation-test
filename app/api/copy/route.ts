import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const DEFAULT_VOICE_GUIDELINES = {
  tone: "professional, clear, and engaging",
  keywords: [],
  avoid: [],
  targetAudience: "general",
};

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { input, mode, voiceGuidelines } = body;

    if (!input || typeof input !== "string") {
      return NextResponse.json(
        { error: "input is required" },
        { status: 400 }
      );
    }

    const guidelines = voiceGuidelines ?? DEFAULT_VOICE_GUIDELINES;
    const tone = guidelines.tone ?? DEFAULT_VOICE_GUIDELINES.tone;
    const keywords = Array.isArray(guidelines.keywords) ? guidelines.keywords : [];
    const avoid = Array.isArray(guidelines.avoid) ? guidelines.avoid : [];
    const targetAudience = guidelines.targetAudience ?? DEFAULT_VOICE_GUIDELINES.targetAudience;

    const openai = new OpenAI({ apiKey });

    const systemPrompt = `You are a brand-aligned copy assistant. Your role is to ${mode === "refine" ? "refine and improve" : "generate"} marketing copy.

Brand voice guidelines:
- Tone: ${tone}
- Target audience: ${targetAudience}
${keywords.length ? `- Preferred keywords/phrases to use: ${keywords.join(", ")}` : ""}
${avoid.length ? `- Words/phrases to avoid: ${avoid.join(", ")}` : ""}

Output only the copy, no explanations or meta-commentary.`;

    const userPrompt =
      mode === "refine"
        ? `Refine this copy to better align with the brand voice:\n\n${input}`
        : `Generate marketing copy based on this brief/description:\n\n${input}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    });

    const output = completion.choices[0]?.message?.content?.trim();
    if (!output) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    return NextResponse.json({ output });
  } catch (err) {
    console.error("Copy API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
