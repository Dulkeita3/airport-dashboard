import Link from "next/link";
import CongestionMap from "@/components/CongestionMap";

export default function CongestionPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-8 text-center">
      <Link
        href="/dashboard"
        className="inline-block mb-6 text-blue-600 hover:underline"
      >
        ← Back to Dashboard
      </Link>

      <h1 className="text-3xl font-bold mb-6 text-slate-900">
        Congestion Mapping
      </h1>

      <CongestionMap />
    </main>
  );
}
