import Link from "next/link";
import { getMessaggi } from "@/lib/db";
import { MessaggioForm } from "./MessaggioForm";

export const dynamic = "force-dynamic";

function formatData(creatoAt: Date) {
  return new Intl.DateTimeFormat("it-IT", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(creatoAt));
}

export default async function BachecaPage() {
  const messaggi = await getMessaggi();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-violet-950/30 to-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(139,92,246,0.08),transparent_50%)]" />
      <header className="relative border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 py-4">
          <Link
            href="/"
            className="text-base text-violet-400 underline-offset-4 transition hover:text-violet-300 hover:underline"
          >
            ← Home
          </Link>
        </div>
      </header>

      <main className="relative mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-8 bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
          Bacheca
        </h1>

        <section className="mb-12 rounded-2xl border border-slate-800/60 bg-slate-900/50 p-6 shadow-xl shadow-black/20 backdrop-blur-sm">
          <MessaggioForm key={messaggi.length} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-300">
            Messaggi
          </h2>

          {messaggi.length === 0 ? (
            <p className="rounded-xl border border-slate-800/50 bg-slate-900/30 p-8 text-center text-lg text-slate-500">
              Nessun messaggio ancora. Scrivi il primo!
            </p>
          ) : (
            <ul className="space-y-4">
              {messaggi.map((m) => (
                <li
                  key={m.id}
                  className="rounded-xl border border-slate-800/50 bg-slate-900/40 p-5 shadow-lg shadow-black/10 transition hover:border-violet-500/20 hover:bg-slate-800/40"
                >
                  <p className="text-lg leading-relaxed text-slate-200">
                    {m.testo}
                  </p>
                  <time
                    dateTime={new Date(m.creato_at).toISOString()}
                    className="mt-2 block text-sm text-slate-500"
                  >
                    {formatData(m.creato_at)}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
