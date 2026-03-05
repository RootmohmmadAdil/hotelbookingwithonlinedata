import mongoose, { type Model } from "mongoose";
import { connectToDatabase } from "./mongodb";

export type BookingPayload = {
  hotelId: string;
  hotelName: string;
  roomId: string;
  roomName: string;
  roomPrice: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  userName: string;
  userPhone: string;
  userEmail: string;
  paymentMethod: "Cash";
  bookingDate: string;
};

export type BookingRecord = BookingPayload & {
  id: string;
  createdAt: string;
};

type BookingDocument = BookingPayload & {
  createdAt: Date;
  updatedAt: Date;
};

const bookingSchema = new mongoose.Schema<BookingDocument>(
  {
    hotelId: String,
    hotelName: String,
    roomId: String,
    roomName: String,
    roomPrice: Number,
    checkIn: String,
    checkOut: String,
    guests: Number,
    userName: String,
    userPhone: String,
    userEmail: String,
    paymentMethod: String,
    bookingDate: String,
  },
  { timestamps: true }
);

const getBookingModel = () => {
  if (mongoose.models.Booking) {
    return mongoose.models.Booking as Model<BookingDocument>;
  }

  return mongoose.model<BookingDocument>("Booking", bookingSchema);
};

function canUseMongoDb() {
  const uri = process.env.MONGODB_URI;
  return Boolean(uri && !uri.includes("<db_password>"));
}

export async function createBooking(payload: BookingPayload) {
  if (!canUseMongoDb()) {
    throw new Error("Booking service is not configured.");
  }

  await connectToDatabase();
  const Booking = getBookingModel();
  const saved = await Booking.create(payload);
  return {
    id: saved.id,
    ...payload,
    createdAt:
      saved.createdAt instanceof Date
        ? saved.createdAt.toISOString()
        : new Date().toISOString(),
  } satisfies BookingRecord;
}

export async function listBookings() {
  if (!canUseMongoDb()) {
    return [] as BookingRecord[];
  }

  try {
    await connectToDatabase();
  } catch {
    return [] as BookingRecord[];
  }

  const Booking = getBookingModel();
  const rows = await Booking.find().sort({ createdAt: -1 }).lean();
  return rows.map((row) => ({
    id: row._id?.toString?.() ?? "",
    hotelId: row.hotelId,
    hotelName: row.hotelName,
    roomId: row.roomId,
    roomName: row.roomName,
    roomPrice: row.roomPrice,
    checkIn: row.checkIn,
    checkOut: row.checkOut,
    guests: row.guests,
    userName: row.userName,
    userPhone: row.userPhone,
    userEmail: row.userEmail,
    paymentMethod: row.paymentMethod,
    bookingDate: row.bookingDate,
    createdAt:
      row.createdAt instanceof Date
        ? row.createdAt.toISOString()
        : new Date().toISOString(),
  })) as BookingRecord[];
}
