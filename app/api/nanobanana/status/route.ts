import { NextRequest, NextResponse } from "next/server";
import { getTaskStatus } from "@/lib/nanobanana";

export async function GET(request: NextRequest) {
  const apiKey = process.env.NANOBANANA_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "NANOBANANA_API_KEY is not configured" },
      { status: 500 }
    );
  }

  const taskId = request.nextUrl.searchParams.get("taskId");
  if (!taskId) {
    return NextResponse.json(
      { error: "taskId is required" },
      { status: 400 }
    );
  }

  try {
    const result = await getTaskStatus(taskId, apiKey);

    if (result.code !== 200) {
      return NextResponse.json(
        { error: result.msg ?? "Failed to get task status" },
        { status: 400 }
      );
    }

    const data = result.data;
    if (!data) {
      return NextResponse.json(
        { error: "No task data" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      taskId: data.taskId,
      successFlag: data.successFlag,
      resultImageUrl: data.response?.resultImageUrl ?? data.response?.originImageUrl,
      errorMessage: data.errorMessage,
    });
  } catch (err) {
    console.error("NanoBanana status error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
