import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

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
    const { brief } = body;

    if (!brief || typeof brief !== "string") {
      return NextResponse.json(
        { error: "brief is required" },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const systemPrompt = `You are a campaign brief assistant. Your role is to review creative briefs and provide structured feedback on clarity and completeness.

Analyze the brief for:
1. **Objectives** - Are campaign goals clear and measurable?
2. **Target Audience** - Is the audience well-defined?
3. **Deliverables** - Are expected outputs specified?
4. **Timeline** - Are deadlines or milestones mentioned?
5. **Success Metrics** - How will success be measured?
6. **Brand/Creative Direction** - Is the creative direction clear?

Respond in JSON format with this structure:
{
  "checklist": [
    { "section": "string", "status": "present" | "missing" | "unclear", "feedback": "string" }
  ],
  "summary": "Brief overall assessment",
  "improvedBrief": "A revised, more complete version of the brief incorporating your suggestions"
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Review this creative brief:\n\n${brief}` },
      ],
      temperature: 0.3,
    });

    const content = completion.choices[0]?.message?.content?.trim();
    if (!content) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : { summary: content, checklist: [], improvedBrief: "" };
      return NextResponse.json(parsed);
    } catch {
      return NextResponse.json({
        checklist: [],
        summary: content,
        improvedBrief: "",
      });
    }
  } catch (err) {
    console.error("Brief API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
