import Link from "next/link";
import { notFound } from "next/navigation";
import StemmaImage from "@/components/StemmaImage";
import { comuni, comuniMap } from "@/data/comuni";

type ComunePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return comuni.map((comune) => ({ slug: comune.slug }));
}

export default async function ComunePage({ params }: ComunePageProps) {
  const { slug } = await params;
  const comune = comuniMap[slug];

  if (!comune) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <article className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <Link href="/provincia-lecce" className="text-sm font-semibold text-brand-sea">
          ← Torna ai comuni
        </Link>
        <div className="mt-4 flex flex-col gap-5 rounded-xl bg-slate-50 p-6 sm:flex-row sm:items-center dark:bg-slate-800">
          <StemmaImage comune={comune.nome} slug={comune.slug} />
          <div>
            <h1 className="text-3xl font-extrabold text-brand-dark dark:text-slate-100">{comune.nome}</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Scheda civica del comune: origine, mito e significato dello stemma.
            </p>
          </div>
        </div>

        <section className="mt-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Origine storica</h2>
            <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">{comune.origineStorica}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Origine mitologica</h2>
            <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
              {comune.origineMitologica}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Significato dello stemma</h2>
            <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
              {comune.significatoStemma}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Fonti</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Le fonti sono esterne e utili per approfondire; per usi accademici verifica anche archivi e pubblicazioni specialistiche.
            </p>
            {comune.fonti.length === 0 ? (
              <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
                Scheda in aggiornamento: fonti specifiche in fase di integrazione.
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {comune.fonti.map((fonte) => (
                  <li key={fonte}>
                    <a
                      href={fonte}
                      target="_blank"
                      rel="noreferrer"
                      className="text-brand-sea underline underline-offset-2"
                    >
                      {fonte}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </article>
    </main>
  );
}
