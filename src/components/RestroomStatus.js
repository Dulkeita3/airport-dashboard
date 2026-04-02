"use client";

import { useEffect, useState } from "react";

export default function RestroomStatus() {
  const [restroomData, setRestroomData] = useState([
    {
      location: "Terminal A - Gate 3",
      cleanliness: "Clean",
      usageCycles: 0,
      stalls: [
        { id: 1, status: "available" },
        { id: 2, status: "occupied" },
        { id: 3, status: "occupied" },
        { id: 4, status: "available" },
        { id: 5, status: "occupied" },
        { id: 6, status: "available" },
      ],
    },
    {
      location: "Terminal B - Gate 8",
      cleanliness: "Clean",
      usageCycles: 0,
      stalls: [
        { id: 1, status: "occupied" },
        { id: 2, status: "available" },
        { id: 3, status: "occupied" },
        { id: 4, status: "available" },
        { id: 5, status: "available" },
      ],
    },
    {
      location: "Terminal C - Gate 12",
      cleanliness: "Needs Cleaning",
      usageCycles: 0,
      stalls: [
        { id: 1, status: "occupied" },
        { id: 2, status: "occupied" },
        { id: 3, status: "needsCleaning" },
        { id: 4, status: "occupied" },
        { id: 5, status: "available" },
        { id: 6, status: "occupied" },
        { id: 7, status: "available" },
      ],
    },
    {
      location: "Terminal D - Gate 5",
      cleanliness: "Clean",
      usageCycles: 0,
      stalls: [
        { id: 1, status: "available" },
        { id: 2, status: "available" },
        { id: 3, status: "occupied" },
        { id: 4, status: "available" },
      ],
    },
    {
      location: "Terminal E - Gate 14",
      cleanliness: "Clean",
      usageCycles: 0,
      stalls: [
        { id: 1, status: "occupied" },
        { id: 2, status: "occupied" },
        { id: 3, status: "available" },
        { id: 4, status: "occupied" },
        { id: 5, status: "available" },
        { id: 6, status: "occupied" },
        { id: 7, status: "available" },
        { id: 8, status: "available" },
      ],
    },
    {
      location: "Terminal F - Gate 2",
      cleanliness: "Needs Cleaning",
      usageCycles: 0,
      stalls: [
        { id: 1, status: "occupied" },
        { id: 2, status: "needsCleaning" },
        { id: 3, status: "occupied" },
        { id: 4, status: "available" },
        { id: 5, status: "occupied" },
      ],
    },
    {
      location: "Terminal G - Gate 9",
      cleanliness: "Clean",
      usageCycles: 0,
      stalls: [
        { id: 1, status: "available" },
        { id: 2, status: "occupied" },
        { id: 3, status: "available" },
        { id: 4, status: "occupied" },
        { id: 5, status: "available" },
        { id: 6, status: "occupied" },
      ],
    },
    {
      location: "Terminal H - Gate 16",
      cleanliness: "Clean",
      usageCycles: 0,
      stalls: [
        { id: 1, status: "available" },
        { id: 2, status: "available" },
        { id: 3, status: "occupied" },
        { id: 4, status: "occupied" },
        { id: 5, status: "available" },
        { id: 6, status: "occupied" },
        { id: 7, status: "available" },
      ],
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRestroomData((prev) =>
        prev.map((room) => {
          let newUsageCycles = room.usageCycles + 1;
          let newCleanliness = room.cleanliness;

          let updatedStalls = room.stalls.map((stall) => {
            if (stall.status === "needsCleaning") return stall;

            const changeChance = Math.random();

            if (stall.status === "available" && changeChance < 0.3) {
              return { ...stall, status: "occupied" };
            }

            if (stall.status === "occupied" && changeChance < 0.25) {
              return { ...stall, status: "available" };
            }

            return stall;
          });

          if (room.cleanliness === "Clean") {
            if (newUsageCycles >= 4 && Math.random() < 0.35) {
              const availableOrOccupied = updatedStalls.filter(
                (stall) => stall.status !== "needsCleaning",
              );

              if (availableOrOccupied.length > 0) {
                const randomStall =
                  availableOrOccupied[
                    Math.floor(Math.random() * availableOrOccupied.length)
                  ];

                updatedStalls = updatedStalls.map((stall) =>
                  stall.id === randomStall.id
                    ? { ...stall, status: "needsCleaning" }
                    : stall,
                );

                newCleanliness = "Needs Cleaning";
                newUsageCycles = 0;
              }
            }
          } else if (room.cleanliness === "Needs Cleaning") {
            if (newUsageCycles >= 3 && Math.random() < 0.4) {
              newCleanliness = "Cleaning in Progress";
              newUsageCycles = 0;
            }
          } else if (room.cleanliness === "Cleaning in Progress") {
            if (newUsageCycles >= 2) {
              updatedStalls = updatedStalls.map((stall) =>
                stall.status === "needsCleaning"
                  ? { ...stall, status: "available" }
                  : stall,
              );

              newCleanliness = "Clean";
              newUsageCycles = 0;
            }
          }

          return {
            ...room,
            stalls: updatedStalls,
            cleanliness: newCleanliness,
            usageCycles: newUsageCycles,
          };
        }),
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getStallColor = (status) => {
    if (status === "available") return "bg-green-500";
    if (status === "occupied") return "bg-red-500";
    if (status === "needsCleaning") return "bg-yellow-400";
    return "bg-gray-400";
  };

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-md border border-gray-300">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Restroom Status
      </h2>

      <div className="flex justify-center gap-4 mb-6 text-sm font-medium flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500" />
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500" />
          <span>Occupied</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-400" />
          <span>Needs Cleaning / Cleaning in Progress</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {restroomData.map((room, index) => {
          const availableCount = room.stalls.filter(
            (stall) => stall.status === "available",
          ).length;

          return (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-xl text-center"
            >
              <h3 className="text-lg font-semibold text-black mb-2">
                {room.location}
              </h3>

              <p className="text-black mb-4">
                {availableCount} / {room.stalls.length} stalls available
              </p>

              <div className="grid grid-cols-3 gap-2">
                {room.stalls.map((stall) => (
                  <div
                    key={stall.id}
                    className={`rounded-lg p-2 text-white text-sm font-medium ${getStallColor(
                      stall.status,
                    )}`}
                  >
                    Stall {stall.id}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
