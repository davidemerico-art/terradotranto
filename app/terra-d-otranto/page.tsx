import Link from "next/link";
import StemmaImage from "@/components/StemmaImage";

export default function TerraDOtrantoPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <article className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
        <h1 className="text-4xl font-extrabold text-brand-dark dark:text-slate-100">
          Terra d&apos;Otranto: storia, mito e stemma
        </h1>

        <div className="mt-6 flex items-center gap-6 rounded-xl bg-slate-50 p-5 dark:bg-slate-800">
          <StemmaImage
            comune="Terra d'Otranto"
            slug="terra-d-otranto"
            className="h-28 w-28 rounded-xl object-contain"
          />
          <p className="text-slate-700 dark:text-slate-300">
            Lo stemma della Terra d&apos;Otranto rappresenta idealmente il legame
            tra città, campagne e mare, uniti in una stessa identità storica.
          </p>
        </div>

        <h2 className="mt-8 text-2xl font-bold text-slate-900 dark:text-slate-100">Origine storica</h2>
        <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">
          La Terra d&apos;Otranto fu una vasta circoscrizione storica del Regno di
          Napoli, comprendente gran parte dell&apos;attuale Salento. In età antica
          il territorio era abitato dai Messapi, poi romanizzato e in seguito
          segnato dall&apos;eredità bizantina e normanna. Otranto, Lecce e Gallipoli
          furono poli principali, con funzioni religiose, militari e commerciali.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Origine mitologica
        </h2>
        <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">
          Nella tradizione popolare salentina, la Terra d&apos;Otranto è descritta
          come terra di approdi eroici e di passaggio tra mondi diversi. I miti
          legano il territorio al mare come soglia simbolica tra Occidente e
          Oriente, luogo di incontro tra divinità marine, santi e narrazioni di
          fondazione.
        </p>

        <h2 className="mt-8 text-2xl font-bold text-slate-900 dark:text-slate-100">
          Significato dello stemma
        </h2>
        <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">
          Lo stemma della Terra d’Otranto è un emblema di profondo valore storico,
           oggi adottato come stemma della Provincia di Lecce.
            È costituito da uno scudo d’oro con quattro pali rossi (le barre d’Aragona) su cui campeggia un delfino 
            “stizzoso” al naturale, guizzante in palo, con la testa rivolta verso il basso nell’atto di mordere una mezza luna d’argento. 
            Il delfino, nella tradizione araldica salentina, rappresenta il legame profondo con il mare e con l’identità marinara del territorio,
             ma anche la forza vitale, l’energia e la capacità di adattarsi e dominare le acque, elementi che richiamano la storia delle popolazioni costiere. 
             La mezza luna, invece, è un simbolo che richiama l’Oriente e il mondo islamico medievale, spesso interpretata in senso araldico come presenza di 
             potenze esterne o minacciose provenienti dal mare. Il fatto che il delfino la morda indica proprio la vittoria, la protezione e il controllo 
             del territorio sulle insidie provenienti dall’esterno, trasformando così l’immagine in un emblema di difesa, dominio e identità forte 
             del Salento rispetto alle influenze storiche che nei secoli hanno attraversato il Mediterraneo.
        </p>

        <Link
          href="/provincia-lecce"
          className="mt-8 inline-block rounded-lg bg-brand-sea px-5 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Vai alla Provincia di Lecce
        </Link>
      </article>
    </main>
  );
}
