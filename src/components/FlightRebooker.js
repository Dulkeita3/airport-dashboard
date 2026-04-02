"use client";

import { useEffect, useState } from "react";

export default function FlightRebooker() {
  const [flights, setFlights] = useState([
    {
      flightNumber: "DL 214",
      destination: "Atlanta",
      departureTime: "2:15 PM",
      delayMinutes: 0,
      status: "On Time",
    },
    {
      flightNumber: "AA 482",
      destination: "Chicago",
      departureTime: "3:05 PM",
      delayMinutes: 18,
      status: "Delayed",
    },
    {
      flightNumber: "UA 907",
      destination: "Denver",
      departureTime: "4:20 PM",
      delayMinutes: 42,
      status: "Monitor Flight",
    },
    {
      flightNumber: "SW 118",
      destination: "Orlando",
      departureTime: "5:10 PM",
      delayMinutes: 0,
      status: "Cancelled",
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlights((prev) =>
        prev.map((flight) => {
          if (flight.status === "Cancelled") {
            return flight;
          }

          const cancelChance = Math.random();
          let newDelay = flight.delayMinutes;

          if (cancelChance < 0.08) {
            return {
              ...flight,
              delayMinutes: flight.delayMinutes,
              status: "Cancelled",
            };
          }

          const change = Math.floor(Math.random() * 16) - 4;
          newDelay = Math.max(0, Math.min(180, flight.delayMinutes + change));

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
    return "View Rebooking Options";
  };

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-md border border-gray-300">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Flight Status & Rebooking
      </h2>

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

            <button
              className={`text-white px-4 py-2 rounded-lg ${getButtonStyle(
                flight.status,
              )}`}
            >
              {getActionText(flight.status)}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
