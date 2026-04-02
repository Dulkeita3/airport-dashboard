"use client";

import { useEffect, useState } from "react";

export default function TSAStatus() {
  const [tsaData, setTsaData] = useState({
    terminalA: { wait: 14, level: "Medium" },
    terminalB: { wait: 7, level: "Low" },
    terminalC: { wait: 18, level: "Medium" },
    terminalD: { wait: 9, level: "Low" },
    terminalE: { wait: 22, level: "High" },
    terminalF: { wait: 11, level: "Medium" },
    terminalG: { wait: 6, level: "Low" },
    terminalH: { wait: 27, level: "High" },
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
          terminalA: updateWait(prev.terminalA.wait),
          terminalB: updateWait(prev.terminalB.wait),
          terminalC: updateWait(prev.terminalC.wait),
          terminalD: updateWait(prev.terminalD.wait),
          terminalE: updateWait(prev.terminalE.wait),
          terminalF: updateWait(prev.terminalF.wait),
          terminalG: updateWait(prev.terminalG.wait),
          terminalH: updateWait(prev.terminalH.wait),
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
        {Object.entries(tsaData).map(([terminal, data]) => (
          <div key={terminal} className="p-4 border border-gray-200 rounded-xl">
            <h3
              className={`text-lg font-semibold ${getColorClass(data.level)}`}
            >
              {terminal.replace("terminal", "Terminal ")}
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
