import type { Metadata } from "next";
import Link from "next/link";
import DarkModeToggle from "@/components/DarkModeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "Terra d'Otranto - Storia e Stemmi",
  description:
    "Portale storico sui comuni della provincia di Lecce, tra mito, storia e araldica civica."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it">
      <body>
        <header className="border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-bold text-brand-dark dark:text-slate-100">
              Terra d&apos;Otranto
            </Link>
            <div className="flex items-center gap-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Link href="/terra-d-otranto" className="hover:text-brand-sea">
                Storia Terra d&apos;Otranto
              </Link>
              <Link href="/provincia-lecce" className="hover:text-brand-sea">
                Provincia di Lecce
              </Link>
              <DarkModeToggle />
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
