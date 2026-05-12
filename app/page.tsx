import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-10">
      <div className="text-center">
        <h1 className="mb-5 text-4xl font-bold">
          AI Debugging Interview Challenge
        </h1>

        <p className="mb-8 text-gray-600">
          Fix all React and Next.js issues in the dashboard.
        </p>

        <Link
          href="/dashboard"
          className="rounded bg-black px-5 py-3 text-white"
        >
          Open Dashboard
        </Link>
      </div>
    </main>
  );
}