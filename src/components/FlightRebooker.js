"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function FlightRebooker() {
  const [flights, setFlights] = useState([
    {
      flightNumber: "DL 214",
      destination: "Atlanta",
      departureTime: "2:15 PM",
      delayMinutes: 0,
      status: "On Time",
      trend: "stable",
    },
    {
      flightNumber: "AA 482",
      destination: "Chicago",
      departureTime: "3:05 PM",
      delayMinutes: 12,
      status: "Delayed",
      trend: "fluctuating",
    },
    {
      flightNumber: "UA 907",
      destination: "Denver",
      departureTime: "4:20 PM",
      delayMinutes: 36,
      status: "Monitor Flight",
      trend: "worsening",
    },
    {
      flightNumber: "SW 118",
      destination: "Orlando",
      departureTime: "5:10 PM",
      delayMinutes: 0,
      status: "On Time",
      trend: "stable",
    },
    {
      flightNumber: "JB 331",
      destination: "Boston",
      departureTime: "6:00 PM",
      delayMinutes: 8,
      status: "Delayed",
      trend: "improving",
    },
    {
      flightNumber: "AA 700",
      destination: "Phoenix (Tester)",
      departureTime: "7:25 PM",
      delayMinutes: 0,
      status: "Cancelled",
      trend: "stable",
    },
  ]);

  const [rebooked, setRebooked] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("rebookedFlight");
    if (saved) {
      setRebooked(JSON.parse(saved));
      localStorage.removeItem("rebookedFlight");
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlights((prev) =>
        prev.map((flight) => {
          if (flight.status === "Cancelled") {
            return flight;
          }

          const cancelChance =
            flight.delayMinutes > 45 && flight.trend === "worsening"
              ? 0.08
              : 0.02;

          if (Math.random() < cancelChance) {
            return {
              ...flight,
              status: "Cancelled",
            };
          }

          let change = 0;

          if (flight.trend === "stable") {
            change = Math.floor(Math.random() * 5) - 2;
          } else if (flight.trend === "fluctuating") {
            change = Math.floor(Math.random() * 9) - 4;
          } else if (flight.trend === "worsening") {
            change = Math.floor(Math.random() * 7) - 1;
          } else if (flight.trend === "improving") {
            change = Math.floor(Math.random() * 7) - 5;
          }

          const newDelay = Math.max(
            0,
            Math.min(90, flight.delayMinutes + change),
          );

          let status = "On Time";
          if (newDelay > 30) status = "Monitor Flight";
          else if (newDelay > 0) status = "Delayed";

          return {
            ...flight,
            delayMinutes: newDelay,
            status,
          };
        }),
      );
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    if (status === "On Time") return "text-green-600";
    if (status === "Delayed") return "text-yellow-500";
    if (status === "Monitor Flight") return "text-orange-500";
    return "text-red-600";
  };

  const getButtonStyle = (status) => {
    if (status === "On Time") return "bg-green-600";
    if (status === "Delayed") return "bg-yellow-500";
    if (status === "Monitor Flight") return "bg-orange-500";
    return "bg-red-600";
  };

  const getActionText = (status) => {
    if (status === "On Time") return "No Action Needed";
    if (status === "Delayed") return "Monitor Flight";
    if (status === "Monitor Flight") return "Monitor Flight";
    return "Flight Cancelled - View Rebooking";
  };

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-md border border-gray-300">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Flight Status & Rebooking
      </h2>

      {rebooked && (
        <div className="mb-6 p-4 border border-green-300 bg-green-50 rounded-xl text-center">
          <h3 className="text-lg font-semibold text-green-700 mb-2">
            ✅ Rebooked Flight Confirmed
          </h3>

          <p className="text-black">
            {rebooked.newFlight.flightNumber} → {rebooked.newFlight.destination}
          </p>

          <p className="text-black">
            Departure: {rebooked.newFlight.departureTime}
          </p>

          <p className="text-green-700 font-medium">Seats confirmed</p>
        </div>
      )}

      <div className="flex justify-center gap-4 mb-6 text-sm font-medium flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500" />
          <span>On Time</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-400" />
          <span>Delayed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-orange-500" />
          <span>Monitor Flight</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500" />
          <span>Cancelled</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {flights.map((flight, index) => (
          <div
            key={index}
            className="p-4 border border-gray-200 rounded-xl text-center"
          >
            <h3 className="text-lg font-semibold mb-2">
              {flight.flightNumber} → {flight.destination}
            </h3>

            <p className="mb-1">Departure: {flight.departureTime}</p>
            <p className="mb-1">Delay: {flight.delayMinutes} mins</p>

            <p className={`font-medium mb-4 ${getStatusColor(flight.status)}`}>
              {flight.status}
            </p>

            {flight.status === "Cancelled" ? (
              <Link
                href={`/rebooking-options?flight=${encodeURIComponent(
                  flight.flightNumber,
                )}&destination=${encodeURIComponent(flight.destination)}`}
                className={`inline-block text-white px-4 py-2 rounded-lg ${getButtonStyle(
                  flight.status,
                )}`}
              >
                {getActionText(flight.status)}
              </Link>
            ) : (
              <button
                className={`text-white px-4 py-2 rounded-lg ${getButtonStyle(
                  flight.status,
                )}`}
              >
                {getActionText(flight.status)}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
