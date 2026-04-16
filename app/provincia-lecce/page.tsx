import ComuniSearchGrid from "@/components/ComuniSearchGrid";
import { comuni } from "@/data/comuni";

export default function ProvinciaLeccePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="mb-8 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <h1 className="text-4xl font-extrabold text-brand-dark dark:text-slate-100">
          Provincia di Lecce - Comuni e stemmi
        </h1>
        <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">
          Clicca su ogni stemma per leggere origine storica, origine mitologica e
          significato araldico del comune.
        </p>
      </section>

      <ComuniSearchGrid comuni={comuni} />
    </main>
  );
}
