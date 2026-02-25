import { NextResponse } from "next/server";
import { hotels } from "@/lib/hotels";

export async function GET() {
  return NextResponse.json({ hotels });
}
