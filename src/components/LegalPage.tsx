import Link from "next/link";
import { Footer } from "@/components/Footer";

/** Gabarit des pages légales : titre, texte, retour à la carte, pied de page. */
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <main id="contenu" tabIndex={-1} className="mx-auto max-w-3xl px-4 py-10 outline-none">
        <Link href="/" className="btn-ghost text-sm">
          Retour à la carte
        </Link>
        <h1 className="section-title mt-8 text-4xl sm:text-5xl">{title}</h1>
        <div className="mt-8 space-y-3 text-sm leading-relaxed text-muted [&_h2]:pt-5 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:uppercase [&_h2]:text-white [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

/** Information que seule la pizzeria peut donner : visible, jamais inventée. */
export function ToFill({ what }: { what: string }) {
  return <strong className="font-semibold text-mango">[À compléter : {what}]</strong>;
}
