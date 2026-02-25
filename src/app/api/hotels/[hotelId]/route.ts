import { NextResponse } from "next/server";
import { getHotelById } from "@/lib/hotels";

export async function GET(
  _request: Request,
  { params }: { params: { hotelId: string } }
) {
  const hotel = getHotelById(params.hotelId);

  if (!hotel) {
    return NextResponse.json({ message: "Hotel not found" }, { status: 404 });
  }

  return NextResponse.json({ hotel });
}
