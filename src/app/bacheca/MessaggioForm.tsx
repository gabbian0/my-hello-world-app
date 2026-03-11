"use client";

import { useFormStatus } from "react-dom";
import { inviaMessaggio } from "./actions";

function MessaggioInput() {
  const { pending } = useFormStatus();
  return (
    <input
      type="text"
      name="testo"
      placeholder="Il tuo messaggio..."
      required
      disabled={pending}
      className="min-h-[3rem] rounded-xl border-2 border-slate-200 bg-white px-4 text-lg text-slate-800 placeholder-slate-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:opacity-60"
    />
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-[3rem] min-w-[6rem] rounded-xl bg-violet-600 px-6 text-lg font-semibold text-white shadow-lg transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-60"
    >
      {pending ? "Invio..." : "Invia"}
    </button>
  );
}

export function MessaggioForm() {
  return (
    <form
      action={inviaMessaggio}
      className="flex flex-col gap-4 sm:flex-row sm:items-end"
    >
      <label className="flex flex-1 flex-col gap-2">
        <span className="text-lg font-medium text-slate-700">
          Scrivi un messaggio
        </span>
        <MessaggioInput />
      </label>
      <SubmitButton />
    </form>
  );
}
