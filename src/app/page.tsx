import Link from "next/link";
import { listHotelsFromStore } from "@/lib/hotelsStore";

export default async function Home() {
  const hotels = await listHotelsFromStore();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <header className="flex flex-wrap items-start gap-6">
          <div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
              >
                View admin bookings
              </Link>
              <span className="inline-flex items-center rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
                {hotels.length} hotels available
              </span>
            </div>
          </div>
        </header>

        <section>
          <h2 className="text-2xl font-semibold">Available hotels</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {hotels.map((hotel) => (
              <article
                key={hotel.id}
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="h-48 w-full object-cover"
                />
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      {hotel.city}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">
                      {hotel.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {hotel.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">
                      ₹{hotel.pricePerNight}/night
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      ⭐ {hotel.rating}
                    </span>
                  </div>
                  <Link
                    href={`/hotels/${hotel.id}`}
                    className="mt-auto inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
                  >
                    Book now
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
