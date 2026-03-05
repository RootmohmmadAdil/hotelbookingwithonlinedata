import { NextResponse } from "next/server";
import { getHotelByIdFromStore } from "@/lib/hotelsStore";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ hotelId: string }> }
) {
  const { hotelId } = await params;
  const hotel = await getHotelByIdFromStore(hotelId);

  if (!hotel) {
    return NextResponse.json({ message: "Hotel not found" }, { status: 404 });
  }

  return NextResponse.json({ hotel });
}
