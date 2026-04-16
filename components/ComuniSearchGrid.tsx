"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import StemmaImage from "@/components/StemmaImage";
import type { ComuneRecord } from "@/data/comuni";

type ComuniSearchGridProps = {
  comuni: ComuneRecord[];
};
// Normalizza una stringa rimuovendo accenti e convertendo in minuscolo
const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function ComuniSearchGrid({ comuni }: ComuniSearchGridProps) {
  const [query, setQuery] = useState("");

  const filteredComuni = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return comuni;
    return comuni.filter((comune) => normalize(comune.nome).includes(q));
  }, [comuni, query]);

  return (
    <>
      <section className="mb-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <label
          htmlFor="search-comune"
          className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Cerca comune
        </label>
        <input
          id="search-comune"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Es. Lecce, Otranto, Gallipoli..."
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 outline-none ring-brand-sea transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {filteredComuni.length} comuni trovati
        </p>
      </section>

      {filteredComuni.length === 0 ? (
        <section className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
          <p className="text-slate-700 dark:text-slate-300">
            Nessun comune trovato. Prova con un altro nome.
          </p>
        </section>
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredComuni.map((comune) => (
            <Link
              key={comune.slug}
              href={`/provincia-lecce/${comune.slug}`}
              className="rounded-2xl bg-white p-5 text-center shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:ring-brand-sea dark:bg-slate-900 dark:ring-slate-700"
            >
              <StemmaImage comune={comune.nome} slug={comune.slug} />
              <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
                {comune.nome}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Apri la scheda dello stemma
              </p>
            </Link>
          ))}
        </section>
      )}
    </>
  );
}
