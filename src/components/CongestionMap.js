"use client";

import { useEffect, useState } from "react";

export default function CongestionMap() {
  const [zones, setZones] = useState([
    { name: "Check-In", level: "Medium" },
    { name: "Security", level: "High" },
    { name: "Terminal A - Gates", level: "Low" },
    { name: "Terminal B - Gates", level: "Medium" },
    { name: "Terminal C - Gates", level: "High" },
    { name: "Food Court", level: "Medium" },
    { name: "Baggage Claim", level: "Low" },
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

  const getColor = (level) => {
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

      <div className="max-w-5xl mx-auto grid grid-cols-3 gap-3 text-white font-semibold text-center">
        <div className={`${getColor(zones[0].level)} p-4 rounded-xl`}>
          <p>{zones[0].name}</p>
          <p>{zones[0].level}</p>
        </div>

        <div className={`${getColor(zones[1].level)} p-4 rounded-xl`}>
          <p>{zones[1].name}</p>
          <p>{zones[1].level}</p>
        </div>

        <div className={`${getColor(zones[5].level)} p-4 rounded-xl`}>
          <p>{zones[5].name}</p>
          <p>{zones[5].level}</p>
        </div>

        <div className={`${getColor(zones[2].level)} p-6 rounded-xl`}>
          <p>{zones[2].name}</p>
          <p>{zones[2].level}</p>
        </div>

        <div className={`${getColor(zones[3].level)} p-6 rounded-xl`}>
          <p>{zones[3].name}</p>
          <p>{zones[3].level}</p>
        </div>

        <div className={`${getColor(zones[4].level)} p-6 rounded-xl`}>
          <p>{zones[4].name}</p>
          <p>{zones[4].level}</p>
        </div>

        <div
          className={`${getColor(zones[6].level)} p-6 rounded-xl col-span-3`}
        >
          <p>{zones[6].name}</p>
          <p>{zones[6].level}</p>
        </div>
      </div>
    </div>
  );
}
