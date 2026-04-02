"use client";

import { useEffect, useState } from "react";

export default function CongestionMap() {
  const [zones, setZones] = useState([
    { name: "Check-In", level: "Medium" },
    { name: "Security", level: "High" },
    { name: "Terminal A", level: "Low" },
    { name: "Terminal B", level: "Medium" },
    { name: "Food Court", level: "High" },
    { name: "Gate Area C", level: "Low" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setZones((prev) =>
        prev.map((zone) => {
          const rand = Math.random();
          let newLevel = zone.level;

          if (rand < 0.2) {
            if (zone.level === "Low") newLevel = "Medium";
            else if (zone.level === "Medium") newLevel = "High";
          } else if (rand > 0.8) {
            if (zone.level === "High") newLevel = "Medium";
            else if (zone.level === "Medium") newLevel = "Low";
          }

          return { ...zone, level: newLevel };
        }),
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getZoneColor = (level) => {
    if (level === "Low") return "bg-green-500";
    if (level === "Medium") return "bg-yellow-400";
    return "bg-red-500";
  };

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-md border border-gray-300">
      <h2 className="text-xl font-semibold mb-4 text-center">Congestion Map</h2>

      <div className="flex justify-center gap-4 mb-6 text-sm font-medium flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500" />
          <span>Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-400" />
          <span>Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500" />
          <span>High</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {zones.map((zone, index) => (
          <div
            key={index}
            className={`${getZoneColor(zone.level)} text-white rounded-xl p-6 text-center font-semibold shadow`}
          >
            <p>{zone.name}</p>
            <p>{zone.level}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
