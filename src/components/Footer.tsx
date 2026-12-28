import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-hairline py-10">
      <div className="mx-auto max-w-5xl px-4">
        <p className="section-title text-2xl">
          <span className="text-white">Bambou</span>
          <span className="text-red">no</span>
        </p>
        <p className="mt-2 max-w-md text-sm text-muted">
          Pizzeria à emporter,{" "}
          {site.address.city} - {site.address.region}.
        </p>
        <p className="mt-2 text-sm">
          <a
            href={`tel:${site.phone}`}
            className="text-white underline underline-offset-4 hover:text-red-text"
          >
            {site.phoneDisplay}
          </a>
        </p>
        <p className="mt-6 text-xs text-muted">
          Les allergènes sont communiqués
          sur demande à la commande.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 text-sm">
          {[
            { href: "/mentions-legales", label: "Mentions légales" },
            { href: "/confidentialite", label: "Confidentialité" },
          ].map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-10 items-center text-muted underline underline-offset-4 hover:text-white">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
