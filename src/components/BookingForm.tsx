"use client";

import { useMemo, useState } from "react";
import Script from "next/script";
import type { Room } from "@/lib/hotels";

type BookingFormProps = {
  hotelId: string;
  hotelName: string;
  rooms: Room[];
};

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function BookingForm({
  hotelId,
  hotelName,
  rooms,
}: BookingFormProps) {
  const [roomId, setRoomId] = useState(rooms[0]?.id ?? "");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<
    "Card" | "UPI" | "Paytm" | "Cash" | "Bank Transfer"
  >("Card");
  const [bookingDate, setBookingDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const selectedRoom = useMemo(
    () => rooms.find((room) => room.id === roomId),
    [roomId, rooms]
  );

  const resetStatus = () => {
    if (status !== "idle") {
      setStatus("idle");
      setMessage("");
    }
  };

  const validate = () => {
    if (
      !roomId ||
      !checkIn ||
      !checkOut ||
      !userName ||
      !userEmail ||
      !userPhone ||
      !paymentMethod ||
      !bookingDate
    ) {
      return "Please fill in all required fields.";
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      return "Check-out must be after check-in.";
    }
    if (guests < 1) {
      return "Guests must be at least 1.";
    }
    return "";
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const error = validate();
    if (error) {
      setStatus("error");
      setMessage(error);
      return;
    }

    if (!selectedRoom) {
      setStatus("error");
      setMessage("Please select a room.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      // Create booking first
      const bookingResponse = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hotelId,
          hotelName,
          roomId: selectedRoom.id,
          roomName: selectedRoom.name,
          roomPrice: selectedRoom.price,
          checkIn,
          checkOut,
          guests,
          userName,
          userPhone,
          userEmail,
          paymentMethod,
          bookingDate,
          paymentStatus: "Pending",
        }),
      });

      if (!bookingResponse.ok) {
        const data = await bookingResponse.json();
        throw new Error(data?.message ?? "Booking failed.");
      }

      const bookingData = await bookingResponse.json();
      const bookingId = bookingData.booking.id;

      // If payment method is not Card, UPI, or Paytm, skip Razorpay
      if (paymentMethod === "Cash" || paymentMethod === "Bank Transfer") {
        setStatus("success");
        setMessage(
          `Booking confirmed! Payment via ${paymentMethod} - Check the admin page for details.`
        );
        setCheckIn("");
        setCheckOut("");
        setGuests(1);
        setUserName("");
        setUserPhone("");
        setUserEmail("");
        return;
      }

      // Handle Paytm payment
      if (paymentMethod === "Paytm") {
        const paytmResponse = await fetch("/api/payments/paytm/initiate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: selectedRoom.price,
            bookingId,
            userName,
            userEmail,
            userPhone,
          }),
        });

        if (!paytmResponse.ok) {
          throw new Error("Failed to initiate Paytm payment.");
        }

        const paytmData = await paytmResponse.json();
        if (paytmData.redirectUrl) {
          window.location.href = paytmData.redirectUrl;
          return;
        }
        throw new Error("Invalid Paytm response.");
      }

      // Create Razorpay order
      const orderResponse = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: selectedRoom.price,
          bookingId,
        }),
      });

      if (!orderResponse.ok) {
        throw new Error("Failed to create payment order.");
      }

      const orderData = await orderResponse.json();
      const razorpayOrder = orderData.order;

      // Open Razorpay payment dialog
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "Hotel Booking",
        description: `${hotelName} - ${selectedRoom.name}`,
        order_id: razorpayOrder.id,
        handler: async (response: any) => {
          try {
            // Verify payment
            const verifyResponse = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });

            if (verifyResponse.ok) {
              setStatus("success");
              setMessage(
                "Payment successful! Booking confirmed. Check the admin page for details."
              );
              setCheckIn("");
              setCheckOut("");
              setGuests(1);
              setUserName("");
              setUserPhone("");
              setUserEmail("");
            } else {
              setStatus("error");
              setMessage("Payment verification failed.");
            }
          } catch (err) {
            setStatus("error");
            setMessage("Payment verification error.");
          }
        },
        prefill: {
          name: userName,
          email: userEmail,
          contact: userPhone,
        },
        theme: {
          color: "#0f172a",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      const messageText =
        error instanceof Error ? error.message : "Booking failed.";
      setStatus("error");
      setMessage(messageText);
    }
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <form
      onSubmit={handleSubmit}
      onChange={resetStatus}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h3 className="text-xl font-semibold">Book this room</h3>
      <p className="mt-1 text-sm text-slate-600">
        Fill in your details and confirm your booking.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          Room type
          <select
            value={roomId}
            onChange={(event) => setRoomId(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2"
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} · ₹{room.price}/night
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Guests
          <input
            type="number"
            min={1}
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Booking date
          <input
            type="date"
            value={bookingDate}
            onChange={(event) => setBookingDate(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Check-in
          <input
            type="date"
            value={checkIn}
            onChange={(event) => setCheckIn(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Check-out
          <input
            type="date"
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Full name
          <input
            type="text"
            value={userName}
            onChange={(event) => setUserName(event.target.value)}
            placeholder="Your name"
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Phone number
          <input
            type="tel"
            value={userPhone}
            onChange={(event) => setUserPhone(event.target.value)}
            placeholder="+91 98765 43210"
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Email address
          <input
            type="email"
            value={userEmail}
            onChange={(event) => setUserEmail(event.target.value)}
            placeholder="you@example.com"
            className="rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Payment method
          <select
            value={paymentMethod}
            onChange={(event) =>
              setPaymentMethod(
                event.target.value as
                  | "Card"
                  | "UPI"
                  | "Paytm"
                  | "Cash"
                  | "Bank Transfer"
              )
            }
            className="rounded-lg border border-slate-300 px-3 py-2"
          >
            <option value="Card">Card (via Razorpay)</option>
            <option value="UPI">UPI (via Razorpay)</option>
            <option value="Paytm">Paytm</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cash">Cash on Arrival</option>
          </select>
        </label>
      </div>

      {selectedRoom ? (
        <p className="mt-4 text-sm text-slate-500">
          Selected: <span className="font-semibold">{selectedRoom.name}</span> ·
          Capacity {selectedRoom.capacity} · ₹{selectedRoom.price}/night
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
      >
        {status === "loading" ? "Processing..." : "Continue to Payment"}
      </button>

      {message ? (
        <p
          className={`mt-3 text-sm ${
            status === "success" ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
    </>
  );
}
