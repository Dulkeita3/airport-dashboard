"use client";

import { useEffect, useState } from "react";

export default function ParkingStatus() {
  const [parkingData, setParkingData] = useState([
    {
      location: "Garage A",
      totalSpots: 1000,
      occupiedSpots: 720,
    },
    {
      location: "Garage B",
      totalSpots: 850,
      occupiedSpots: 430,
    },
    {
      location: "Garage C",
      totalSpots: 600,
      occupiedSpots: 510,
    },
    {
      location: "Lot D",
      totalSpots: 1200,
      occupiedSpots: 840,
    },
    {
      location: "Lot E",
      totalSpots: 900,
      occupiedSpots: 300,
    },
    {
      location: "Garage F",
      totalSpots: 750,
      occupiedSpots: 620,
    },
    {
      location: "Lot G",
      totalSpots: 500,
      occupiedSpots: 190,
    },
    {
      location: "Garage H",
      totalSpots: 1100,
      occupiedSpots: 980,
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParkingData((prev) =>
        prev.map((area) => {
          const trafficChance = Math.random();
          let change = 0;

          if (trafficChance < 0.2) {
            change = Math.floor(Math.random() * 31) - 5;
          } else {
            change = Math.floor(Math.random() * 11) - 5;
          }

          const newOccupied = Math.max(
            0,
            Math.min(area.totalSpots, area.occupiedSpots + change),
          );

          return {
            ...area,
            occupiedSpots: newOccupied,
          };
        }),
      );
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const getPercentFull = (occupied, total) => {
    return Math.round((occupied / total) * 100);
  };

  const getAvailableSpots = (occupied, total) => {
    return total - occupied;
  };

  const getStatusColor = (percentFull) => {
    if (percentFull < 50) return "text-green-600";
    if (percentFull < 80) return "text-yellow-500";
    return "text-red-600";
  };

  const getBarColor = (percentFull) => {
    if (percentFull < 50) return "bg-green-500";
    if (percentFull < 80) return "bg-yellow-400";
    return "bg-red-500";
  };

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-md border border-gray-300">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Parking Availability
      </h2>

      <div className="flex justify-center gap-4 mb-6 text-sm font-medium flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500" />
          <span>Low Usage</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-400" />
          <span>Moderate Usage</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500" />
          <span>High Usage</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {parkingData.map((area, index) => {
          const percentFull = getPercentFull(
            area.occupiedSpots,
            area.totalSpots,
          );
          const availableSpots = getAvailableSpots(
            area.occupiedSpots,
            area.totalSpots,
          );

          return (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-xl text-center"
            >
              <h3 className="text-lg font-semibold text-black mb-2">
                {area.location}
              </h3>

              <p className="text-black">
                {availableSpots} spots available / {area.totalSpots} total
              </p>

              <p className={`font-medium mb-3 ${getStatusColor(percentFull)}`}>
                {percentFull}% full
              </p>

              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className={`h-4 rounded-full ${getBarColor(percentFull)}`}
                  style={{ width: `${percentFull}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
