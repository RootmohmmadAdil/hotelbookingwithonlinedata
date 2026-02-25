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
  paymentMethod: "Card" | "UPI" | "Paytm" | "Cash" | "Bank Transfer";
  bookingDate: string;
  paymentStatus?: "Pending" | "Completed" | "Failed";
  transactionId?: string;
};

export type BookingRecord = BookingPayload & {
  id: string;
  createdAt: string;
};

type BookingDocument = BookingPayload & {
  createdAt: Date;
  updatedAt: Date;
  paymentStatus?: "Pending" | "Completed" | "Failed";
  transactionId?: string;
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
    paymentStatus: { type: String, default: "Pending" },
    transactionId: String,
  },
  { timestamps: true }
);

const getBookingModel = () => {
  if (mongoose.models.Booking) {
    return mongoose.models.Booking as Model<BookingDocument>;
  }

  return mongoose.model<BookingDocument>("Booking", bookingSchema);
};

const globalForBookings = globalThis as unknown as {
  bookingsStore?: BookingRecord[];
};

const inMemoryStore = globalForBookings.bookingsStore ?? [];

function normalizeBooking(booking: BookingPayload): BookingRecord {
  return {
    ...booking,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
  };
}

export async function createBooking(payload: BookingPayload) {
  if (process.env.MONGODB_URI) {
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

  const record = normalizeBooking(payload);
  inMemoryStore.unshift(record);
  globalForBookings.bookingsStore = inMemoryStore;
  return record;
}

export async function listBookings() {
  if (process.env.MONGODB_URI) {
    await connectToDatabase();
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
      paymentStatus: row.paymentStatus ?? "Pending",
      transactionId: row.transactionId,
      createdAt:
        row.createdAt instanceof Date
          ? row.createdAt.toISOString()
          : new Date().toISOString(),
    })) as BookingRecord[];
  }

  return inMemoryStore;
}
