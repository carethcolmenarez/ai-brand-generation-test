import { NextRequest, NextResponse } from "next/server";
import { generateImage } from "@/lib/nanobanana";

export async function POST(request: NextRequest) {
  const apiKey = process.env.NANOBANANA_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "NANOBANANA_API_KEY is not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { prompt, aspectRatio, resolution, imageUrls } = body;

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "prompt is required" },
        { status: 400 }
      );
    }

    const baseUrl = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : process.env.NEXT_PUBLIC_APP_URL;
    const isPublicUrl = baseUrl && !baseUrl.includes("localhost");

    const result = await generateImage(
      {
        prompt,
        aspectRatio: aspectRatio ?? "1:1",
        resolution: resolution ?? "2K",
        imageUrls: Array.isArray(imageUrls) ? imageUrls : [],
        ...(isPublicUrl && { callBackUrl: `${baseUrl}/api/webhook/nanobanana` }),
      },
      apiKey
    );

    if (result.code !== 200 || !result.data?.taskId) {
      return NextResponse.json(
        { error: result.message ?? "Failed to start generation" },
        { status: 400 }
      );
    }

    return NextResponse.json({ taskId: result.data.taskId });
  } catch (err) {
    console.error("NanoBanana generate error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
