import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <h1 className="text-4xl font-bold text-indigo-600">
        Hello World
      </h1>
      <Link
        href="/bacheca"
        className="rounded-xl bg-indigo-600 px-6 py-3 text-lg font-medium text-white hover:bg-indigo-700"
      >
        Vai alla Bacheca
      </Link>
    </div>
  );
}
