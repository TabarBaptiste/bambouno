import type { Metadata } from "next";
import { LegalPage, ToFill } from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: `Données utilisées par le site de ${site.name}.`,
  alternates: { canonical: "/confidentialite" },
};

export default function Confidentialite() {
  return (
    <LegalPage title="Confidentialité">
      <p>Le site n&apos;a ni compte client, ni paiement en ligne, ni publicité.</p>

      <h2>Votre commande</h2>
      <p>
        Le panier, le prénom, le téléphone de rappel et les remarques restent enregistrés dans
        votre navigateur, sur votre appareil. Ils ne partent que si vous appuyez sur « Commander
        sur WhatsApp » : ils sont alors placés dans le message adressé à la pizzeria, et traités
        par WhatsApp (Meta) selon ses propres règles. Pour les effacer, videz les données du site
        dans votre navigateur.
      </p>

      <h2>Mesure d&apos;audience et hébergement</h2>
      <ul>
        <li>Umami compte les visites et les commandes envoyées, sans cookie et sans vous identifier.</li>
        <li>
          Netlify héberge le site et traite les données techniques de connexion, dont
          l&apos;adresse IP.
        </li>
        <li>Le plan Google Maps n&apos;est chargé que si vous le demandez ; Google peut alors déposer des cookies.</li>
      </ul>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l&apos;accès, la rectification ou l&apos;effacement de vos données à la
        pizzeria au {site.phoneDisplay}, ou par e-mail à <ToFill what="adresse e-mail" />. Vous
        pouvez aussi saisir la CNIL (cnil.fr).
      </p>
      <p>
        Durée de conservation des messages de commande par la pizzeria :{" "}
        <ToFill what="durée" />.
      </p>
    </LegalPage>
  );
}
