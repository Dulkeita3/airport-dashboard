import { restroomData } from "@/data/mockData";

export default function RestroomStatus() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
      <h2 className="text-xl font-semibold mb-4 text-slate-900">
        Restroom Status
      </h2>

      <div className="space-y-4">
        {restroomData.map((room, index) => {
          const available = room.totalStalls - room.occupiedStalls;

          return (
            <div key={index}>
              <p className="font-medium text-slate-800">{room.location}</p>

              <p className="text-slate-700">
                {available} / {room.totalStalls} stalls available
              </p>

              <p className="text-slate-600">Cleanliness: {room.cleanliness}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
