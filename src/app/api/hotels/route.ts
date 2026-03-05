import { NextResponse } from "next/server";
import { listHotelsFromStore } from "@/lib/hotelsStore";

export async function GET() {
  const hotels = await listHotelsFromStore();
  return NextResponse.json({ hotels });
}
