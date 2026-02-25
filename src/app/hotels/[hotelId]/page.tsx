import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import { getHotelById, hotels } from "@/lib/hotels";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return hotels.map((hotel) => ({ hotelId: hotel.id }));
}

export default async function HotelDetails({
  params,
}: {
  params: Promise<{ hotelId: string }>;
}) {
  const { hotelId } = await params;
  const hotel = getHotelById(decodeURIComponent(hotelId));

  if (!hotel) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-semibold">Hotel not found</h1>
          <p className="mt-2 text-slate-600">
            Please return to the hotel list and try again.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Back to hotels
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-4">
          <Link href="/" className="text-sm font-semibold text-slate-500">
            ← Back to hotels
          </Link>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {hotel.city}
                </p>
                <h1 className="mt-2 text-3xl font-semibold">
                  {hotel.name}
                </h1>
                <p className="mt-3 text-slate-600">{hotel.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                  ⭐ {hotel.rating}
                </span>
                <span className="text-lg font-semibold text-slate-900">
                  ₹{hotel.pricePerNight}/night avg
                </span>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Available rooms</h2>
            <div className="grid gap-4">
              {hotel.rooms.map((room) => (
                <div
                  key={room.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{room.name}</h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Capacity: {room.capacity} guests
                      </p>
                    </div>
                    <span className="text-lg font-semibold text-slate-900">
                      ₹{room.price}/night
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {room.amenities.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <BookingForm
            hotelId={hotel.id}
            hotelName={hotel.name}
            rooms={hotel.rooms}
          />
        </section>
      </div>
    </div>
  );
}
