import Link from "next/link";
import { listBookings } from "@/lib/bookingsStore";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const bookings = await listBookings();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Admin dashboard
            </p>
            <h1 className="mt-2 text-3xl font-semibold">All bookings</h1>
            <p className="mt-2 text-slate-600">
              View recent reservations placed from the hotel detail pages.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            Back to hotels
          </Link>
        </header>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Guest</th>
                  <th className="px-4 py-3 font-semibold">Hotel</th>
                  <th className="px-4 py-3 font-semibold">Room</th>
                  <th className="px-4 py-3 font-semibold">Dates</th>
                  <th className="px-4 py-3 font-semibold">Guests</th>
                  <th className="px-4 py-3 font-semibold">Phone</th>
                  <th className="px-4 py-3 font-semibold">Payment</th>
                  <th className="px-4 py-3 font-semibold">Booked on</th>
                  <th className="px-4 py-3 font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td
                      className="px-4 py-6 text-center text-slate-500"
                      colSpan={9}
                    >
                      No bookings yet. Make a reservation to see it here.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-t border-slate-200"
                    >
                      <td className="px-4 py-4">
                        <div className="font-semibold text-slate-900">
                          {booking.userName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {booking.userEmail}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        {booking.hotelName}
                      </td>
                      <td className="px-4 py-4">{booking.roomName}</td>
                      <td className="px-4 py-4">
                        {booking.checkIn} → {booking.checkOut}
                      </td>
                      <td className="px-4 py-4 text-center">
                        {booking.guests}
                      </td>
                      <td className="px-4 py-4">{booking.userPhone}</td>
                      <td className="px-4 py-4">{booking.paymentMethod}</td>
                      <td className="px-4 py-4">{booking.bookingDate}</td>
                      <td className="px-4 py-4">₹{booking.roomPrice}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
