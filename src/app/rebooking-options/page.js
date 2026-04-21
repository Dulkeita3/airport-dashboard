"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function RebookingOptionsPage() {
  const searchParams = useSearchParams();
  const flight = searchParams.get("flight") || "Unknown Flight";
  const destination = searchParams.get("destination") || "Unknown Destination";

  const rebookingOptions = [
    {
      flightNumber: "AA 903",
      departureTime: "7:10 PM",
      destination,
      seatsLeft: 4,
    },
    {
      flightNumber: "DL 551",
      departureTime: "8:05 PM",
      destination,
      seatsLeft: 6,
    },
    {
      flightNumber: "UA 284",
      departureTime: "9:20 PM",
      destination,
      seatsLeft: 2,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 p-8 text-center">
      <Link
        href="/rebooking"
        className="inline-block mb-6 text-blue-600 hover:underline"
      >
        ← Back to Flight Rebooking
      </Link>

      <h1 className="text-3xl font-bold mb-4 text-slate-900">
        Rebooking Options
      </h1>

      <p className="mb-8 text-slate-700">
        {flight} to {destination} was cancelled. Here are the next available
        rebooking options.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {rebookingOptions.map((option, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md border border-slate-200"
          >
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              {option.flightNumber}
            </h2>

            <p className="text-slate-800 mb-1">
              Destination: {option.destination}
            </p>

            <p className="text-slate-800 mb-1">
              Departure: {option.departureTime}
            </p>

            <p className="text-red-600 font-medium mb-4">
              {option.seatsLeft} seats remaining
            </p>

            <button
              onClick={() => {
                localStorage.setItem(
                  "rebookedFlight",
                  JSON.stringify({
                    originalFlight: flight,
                    newFlight: option,
                  }),
                );
                window.location.href = "/rebooking";
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Select Flight
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
