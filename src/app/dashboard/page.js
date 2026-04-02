import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold mb-8 text-slate-900 text-center">
        Airport Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/tsa"
          className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-slate-900 text-center">
            TSA Wait Times
          </h2>
        </Link>

        <Link
          href="/parking"
          className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-slate-900 text-center">
            Parking Availability
          </h2>
        </Link>

        <Link
          href="/restrooms"
          className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-slate-900 text-center">
            Restroom Status
          </h2>
        </Link>

        <Link
          href="/congestion"
          className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-slate-900 text-center">
            Congestion Mapping
          </h2>
        </Link>

        <Link
          href="/rebooking"
          className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-slate-900 text-center">
            Flight Rebooking
          </h2>
        </Link>
      </div>
    </main>
  );
}
