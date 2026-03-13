import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, msg, data } = body;

    if (!data?.taskId) {
      return NextResponse.json({ status: "received" });
    }

    if (code === 200 && data.info?.resultImageUrl) {
      const supabase = createServiceClient();
      if (supabase) {
        try {
          await supabase.from("generated_images").upsert(
            {
              task_id: data.taskId,
              url: data.info.resultImageUrl,
              created_at: new Date().toISOString(),
            },
            { onConflict: "task_id" }
          );
        } catch {
          // Table may not exist yet; webhook still acknowledges receipt
        }
      }
    }

    return NextResponse.json({ status: "received" });
  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ status: "received" }, { status: 200 });
  }
}
