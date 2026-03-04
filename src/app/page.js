import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-4xl font-bold mb-6 text-gray-900">
        Smart Airport Experience
      </h1>

      <p className="mb-8 text-gray-600 max-w-xl">
        Real-time airport visibility, predictive alerts, and an integrated
        journey dashboard.
      </p>

      <Link
        href="/dashboard"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
      >
        Enter Dashboard
      </Link>
    </main>
  );
}
