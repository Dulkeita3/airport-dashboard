import { tsaData } from "@/data/mockData";

export default function TSAStatus() {
  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-md border border-gray-300">
      <h2 className="text-xl font-semibold mb-4">TSA Wait Times</h2>

      <div className="space-y-2">
        <p>
          Terminal A: {tsaData.terminalA.wait} mins ({tsaData.terminalA.level})
        </p>

        <p>
          Terminal B: {tsaData.terminalB.wait} mins ({tsaData.terminalB.level})
        </p>
      </div>
    </div>
  );
}
