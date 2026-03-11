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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-violet-50">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-2xl px-4 py-4">
          <Link
            href="/"
            className="text-base text-violet-600 underline-offset-4 hover:underline"
          >
            ← Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-slate-800 sm:text-4xl">
          Bacheca
        </h1>

        <section className="mb-12 rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/50">
          <MessaggioForm key={messaggi.length} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-700">
            Messaggi
          </h2>

          {messaggi.length === 0 ? (
            <p className="rounded-xl bg-white/60 p-8 text-center text-lg text-slate-500">
              Nessun messaggio ancora. Scrivi il primo!
            </p>
          ) : (
            <ul className="space-y-4">
              {messaggi.map((m) => (
                  <li
                    key={m.id}
                    className="rounded-xl bg-white p-5 shadow-md shadow-slate-200/30 transition hover:shadow-lg"
                  >
                    <p className="text-lg leading-relaxed text-slate-800">
                      {m.testo}
                    </p>
                    <time
                      dateTime={new Date(m.creato_at).toISOString()}
                      className="mt-2 block text-sm text-slate-500"
                    >
                      {formatData(m.creato_at)}
                    </time>
                  </li>
                )
              )}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
