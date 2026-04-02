"use client";

import { useEffect, useState } from "react";

export default function TSAStatus() {
  const [tsaData, setTsaData] = useState({
    checkpointA: { wait: 14, level: "Medium" },
    checkpointB: { wait: 7, level: "Low" },
    checkpointC: { wait: 18, level: "Medium" },
    checkpointD: { wait: 9, level: "Low" },
    checkpointE: { wait: 22, level: "High" },
    checkpointF: { wait: 11, level: "Medium" },
    checkpointG: { wait: 6, level: "Low" },
    checkpointH: { wait: 27, level: "High" },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTsaData((prev) => {
        const updateWait = (current) => {
          const rushChance = Math.random();
          let change = 0;

          if (rushChance < 0.15) {
            change = Math.floor(Math.random() * 5) + 3;
          } else {
            change = Math.floor(Math.random() * 3) - 1;
          }

          const newWait = Math.max(3, Math.min(40, current + change));

          let level = "Low";
          if (newWait >= 20) level = "High";
          else if (newWait >= 10) level = "Medium";

          return { wait: newWait, level };
        };

        return {
          checkpointA: updateWait(prev.checkpointA.wait),
          checkpointB: updateWait(prev.checkpointB.wait),
          checkpointC: updateWait(prev.checkpointC.wait),
          checkpointD: updateWait(prev.checkpointD.wait),
          checkpointE: updateWait(prev.checkpointE.wait),
          checkpointF: updateWait(prev.checkpointF.wait),
          checkpointG: updateWait(prev.checkpointG.wait),
          checkpointH: updateWait(prev.checkpointH.wait),
        };
      });
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getColorClass = (level) => {
    if (level === "Low") return "text-green-600";
    if (level === "Medium") return "text-yellow-500";
    return "text-red-600";
  };

  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-md border border-gray-300">
      <h2 className="text-xl font-semibold mb-6 text-center">TSA Wait Times</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
        {Object.entries(tsaData).map(([checkpoint, data]) => (
          <div
            key={checkpoint}
            className="p-4 border border-gray-200 rounded-xl"
          >
            <h3
              className={`text-lg font-semibold ${getColorClass(data.level)}`}
            >
              {checkpoint.replace("checkpoint", "Checkpoint ")}
            </h3>
            <p className={getColorClass(data.level)}>
              {data.wait} mins ({data.level})
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
