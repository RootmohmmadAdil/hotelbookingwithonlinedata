import Link from "next/link";
import { hotels } from "@/lib/hotels";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <header className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
              Hotel booking
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              Find your stay and book in minutes.
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Browse curated hotels, explore rooms, and confirm your booking in
              one simple flow.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/admin"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                View admin bookings
              </Link>
              <span className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                {hotels.length} hotels available
              </span>
            </div>
          </div>
          <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Need help?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Select a hotel to see room options, pricing, and book instantly.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-500">
              <li>✔ Instant booking confirmation</li>
              <li>✔ Flexible date selection</li>
              <li>✔ Admin view of bookings</li>
            </ul>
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
                    className="mt-auto inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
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
