import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-10 bg-gradient-to-br from-slate-950 via-violet-950/40 to-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.25),transparent)]" />
      <h1 className="relative z-10 bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-300 bg-clip-text text-5xl font-bold tracking-tight text-transparent">
        Hello World
      </h1>
      <Link
        href="/bacheca"
        className="relative z-10 rounded-xl bg-violet-600 px-8 py-4 text-lg font-semibold text-white shadow-[0_0_30px_-5px_rgba(139,92,246,0.5)] transition hover:bg-violet-500 hover:shadow-[0_0_40px_-5px_rgba(139,92,246,0.6)] active:scale-[0.98]"
      >
        Vai alla Bacheca
      </Link>
    </div>
  );
}
