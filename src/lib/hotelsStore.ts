import mongoose, { type Model } from "mongoose";
import { connectToDatabase } from "./mongodb";
import { hotels as seedHotels, type Hotel, type Room } from "./hotels";

type RoomDocument = Room;

type HotelDocument = {
  id: string;
  name: string;
  city: string;
  pricePerNight: number;
  image: string;
  rating: number;
  description: string;
  rooms: RoomDocument[];
  createdAt: Date;
  updatedAt: Date;
};

const roomSchema = new mongoose.Schema<RoomDocument>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    capacity: { type: Number, required: true },
    amenities: { type: [String], default: [] },
  },
  { _id: false }
);

const hotelSchema = new mongoose.Schema<HotelDocument>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    city: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    image: { type: String, required: true },
    rating: { type: Number, required: true },
    description: { type: String, required: true },
    rooms: { type: [roomSchema], default: [] },
  },
  { timestamps: true }
);

const getHotelModel = () => {
  if (mongoose.models.Hotel) {
    return mongoose.models.Hotel as Model<HotelDocument>;
  }

  return mongoose.model<HotelDocument>("Hotel", hotelSchema);
};

function normalizeHotel(hotel: HotelDocument): Hotel {
  return {
    id: hotel.id,
    name: hotel.name,
    city: hotel.city,
    pricePerNight: hotel.pricePerNight,
    image: hotel.image,
    rating: hotel.rating,
    description: hotel.description,
    rooms: hotel.rooms.map((room) => ({
      id: room.id,
      name: room.name,
      price: room.price,
      capacity: room.capacity,
      amenities: room.amenities,
    })),
  };
}

async function seedHotelsIfEmpty() {
  const HotelModel = getHotelModel();
  const count = await HotelModel.countDocuments();

  if (count === 0) {
    await HotelModel.insertMany(seedHotels);
  } else {
    // Update existing hotels with new data to match seed
    const seedIds = seedHotels.map((h) => h.id);
    await HotelModel.deleteMany({ id: { $nin: seedIds } });
    for (const hotel of seedHotels) {
      await HotelModel.updateOne({ id: hotel.id }, { $set: hotel }, { upsert: true });
    }
  }
}

export async function listHotelsFromStore() {
  if (!process.env.MONGODB_URI) {
    return seedHotels;
  }

  try {
    await connectToDatabase();
    await seedHotelsIfEmpty();
  } catch {
    return seedHotels;
  }

  const HotelModel = getHotelModel();
  const rows = await HotelModel.find().sort({ createdAt: 1 }).lean();

  return rows.map((row) =>
    normalizeHotel({
      id: row.id,
      name: row.name,
      city: row.city,
      pricePerNight: row.pricePerNight,
      image: row.image,
      rating: row.rating,
      description: row.description,
      rooms: row.rooms,
      createdAt:
        row.createdAt instanceof Date ? row.createdAt : new Date(row.createdAt),
      updatedAt:
        row.updatedAt instanceof Date ? row.updatedAt : new Date(row.updatedAt),
    })
  );
}

export async function getHotelByIdFromStore(hotelId: string) {
  if (!process.env.MONGODB_URI) {
    return seedHotels.find((hotel) => hotel.id === hotelId) ?? null;
  }

  try {
    await connectToDatabase();
    await seedHotelsIfEmpty();
  } catch {
    return seedHotels.find((hotel) => hotel.id === hotelId) ?? null;
  }

  const HotelModel = getHotelModel();
  const row = await HotelModel.findOne({ id: hotelId }).lean();

  if (!row) {
    return null;
  }

  return normalizeHotel({
    id: row.id,
    name: row.name,
    city: row.city,
    pricePerNight: row.pricePerNight,
    image: row.image,
    rating: row.rating,
    description: row.description,
    rooms: row.rooms,
    createdAt: row.createdAt instanceof Date ? row.createdAt : new Date(row.createdAt),
    updatedAt: row.updatedAt instanceof Date ? row.updatedAt : new Date(row.updatedAt),
  });
}