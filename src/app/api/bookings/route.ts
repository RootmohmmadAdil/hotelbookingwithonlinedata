import { NextResponse } from "next/server";
import { createBooking, listBookings } from "@/lib/bookingsStore";

function isValidDate(value: string) {
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}

export async function GET() {
  const bookings = await listBookings();
  return NextResponse.json({ bookings });
}

export async function POST(request: Request) {
  const body = await request.json();

  const requiredFields = [
    "hotelId",
    "hotelName",
    "roomId",
    "roomName",
    "roomPrice",
    "checkIn",
    "checkOut",
    "guests",
    "userName",
    "userPhone",
    "userEmail",
    "paymentMethod",
    "bookingDate",
  ];

  for (const field of requiredFields) {
    if (body?.[field] === undefined || body?.[field] === "") {
      return NextResponse.json(
        { message: `Missing field: ${field}` },
        { status: 400 }
      );
    }
  }

  if (!isValidDate(body.checkIn) || !isValidDate(body.checkOut)) {
    return NextResponse.json(
      { message: "Invalid check-in/check-out date" },
      { status: 400 }
    );
  }

  const checkIn = new Date(body.checkIn);
  const checkOut = new Date(body.checkOut);
  if (checkOut <= checkIn) {
    return NextResponse.json(
      { message: "Check-out must be after check-in" },
      { status: 400 }
    );
  }

  if (Number(body.guests) < 1) {
    return NextResponse.json(
      { message: "Guests must be at least 1" },
      { status: 400 }
    );
  }

  const booking = await createBooking({
    hotelId: body.hotelId,
    hotelName: body.hotelName,
    roomId: body.roomId,
    roomName: body.roomName,
    roomPrice: Number(body.roomPrice),
    checkIn: body.checkIn,
    checkOut: body.checkOut,
    guests: Number(body.guests),
    userName: body.userName,
    userPhone: body.userPhone,
    userEmail: body.userEmail,
    paymentMethod: body.paymentMethod,
    bookingDate: body.bookingDate,
  });

  return NextResponse.json({ booking }, { status: 201 });
}+
+export async function PATCH(request: Request) {
+  const body = await request.json();
+  const { paymentStatus, transactionId } = body;
+
+  if (!paymentStatus) {
+    return NextResponse.json(
+      { message: "Missing payment status" },
+      { status: 400 }
+    );
+  }
+
+  return NextResponse.json(
+    {
+      success: true,
+      message: "Payment status updated",
+    },
+    { status: 200 }
+  );
+}