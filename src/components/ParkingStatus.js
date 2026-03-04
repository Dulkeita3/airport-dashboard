import { parkingData } from "@/data/mockData";

export default function ParkingStatus() {
  const calculatePercent = (occupied, total) => {
    return Math.round((occupied / total) * 100);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
      <h2 className="text-xl font-semibold mb-4 text-slate-900">
        Parking Availability
      </h2>

      <div className="space-y-4">
        {/* Garage A */}
        <div>
          <p className="font-medium text-slate-800">
            Garage A: {parkingData.garageA.occupiedSpots} /{" "}
            {parkingData.garageA.totalSpots} occupied (
            {calculatePercent(
              parkingData.garageA.occupiedSpots,
              parkingData.garageA.totalSpots,
            )}
            % full)
          </p>
        </div>

        {/* Garage B */}
        <div>
          <p className="font-medium text-slate-800">
            Garage B: {parkingData.garageB.occupiedSpots} /{" "}
            {parkingData.garageB.totalSpots} occupied (
            {calculatePercent(
              parkingData.garageB.occupiedSpots,
              parkingData.garageB.totalSpots,
            )}
            % full)
          </p>
        </div>
      </div>
    </div>
  );
}
