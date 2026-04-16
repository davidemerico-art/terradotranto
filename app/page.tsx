import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <p className="mb-3 inline-block rounded-full bg-brand-sand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700 dark:bg-slate-700 dark:text-slate-100">
         Salento-terra d'otranto
        </p>
        <h1 className="text-4xl font-extrabold text-brand-dark dark:text-slate-100">
          Salento: dai Messapi al mondo greco e romano
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          Il Salento, cuore della storica Terra d'Otranto, 
          affonda le sue radici nella civiltà dei Messapi, 
          popolo che ha lasciato in eredità necropoli, 
          mura difensive e luoghi sacri. 
          Con l’arrivo della Magna Grecia, 
          il territorio entra in piena connessione con il mondo mediterraneo orientale: 
          lingua, arti e scambi commerciali influenzano profondamente sia i centri costieri 
          sia quelli dell’entroterra.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
         In età romana, la penisola salentina diventa un importante snodo tra Adriatico e Ionio: 
         strade, porti e municipi contribuiscono a definire un paesaggio urbano e rurale organizzato e dinamico. 
         Nel Medioevo, questo assetto si trasforma ulteriormente sotto Bizantini, Normanni e Aragonesi.
          Questa stratificazione storica è ancora oggi leggibile nella toponomastica, 
          nelle tradizioni popolari e negli stemmi dei comuni.
        </p>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <Link
          href="/terra-d-otranto"
          className="rounded-2xl bg-brand-dark p-6 text-white shadow-sm transition hover:opacity-95"
        >
          <h2 className="text-2xl font-bold">Stemma Terra d&apos;Otranto</h2>
          <p className="mt-2 text-slate-100">
            Clicca e leggi la storia completa, tra origine storica e mito.
          </p>
        </Link>
        <Link
          href="/provincia-lecce"
          className="rounded-2xl bg-brand-sea p-6 text-white shadow-sm transition hover:opacity-95"
        >
          <h2 className="text-2xl font-bold">Provincia di Lecce</h2>
          <p className="mt-2 text-teal-50">
            Entra nella galleria dei comuni e apri ogni stemma.
          </p>
        </Link>
      </section>
    </main>
  );
}
