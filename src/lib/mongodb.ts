import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.warn("MONGODB_URI is not set. Falling back to in-memory store.");
}

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalForMongoose = globalThis as unknown as {
  mongooseCache?: MongooseCache;
};

const mongooseCache: MongooseCache =
  globalForMongoose.mongooseCache ?? { conn: null, promise: null };

export async function connectToDatabase() {
  if (!MONGODB_URI) {
    throw new Error("Missing MONGODB_URI");
  }

  if (mongooseCache.conn) {
    return mongooseCache.conn;
  }

  if (!mongooseCache.promise) {
    mongooseCache.promise = mongoose.connect(MONGODB_URI, {
      dbName: process.env.MONGODB_DB || "hotel_booking",
    });
  }

  mongooseCache.conn = await mongooseCache.promise;
  globalForMongoose.mongooseCache = mongooseCache;

  return mongooseCache.conn;
}
