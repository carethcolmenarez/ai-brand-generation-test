import { NextResponse } from "next/server";
import templates from "@/lib/prompts/templates.json";

export async function GET() {
  return NextResponse.json(templates);
}
