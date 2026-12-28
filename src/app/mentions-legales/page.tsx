import type { Metadata } from "next";
import { LegalPage, ToFill } from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Éditeur et hébergeur du site de ${site.name}.`,
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales">
      <h2>Éditeur du site</h2>
      <ul>
        <li>Nom commercial : {site.name}</li>
        <li>Raison sociale et forme juridique : <ToFill what="raison sociale" /></li>
        <li>SIRET : <ToFill what="numéro SIRET" /></li>
        <li>Adresse du siège : <ToFill what="adresse" /></li>
        <li>Téléphone : <a href={`tel:${site.phone}`} className="underline">{site.phoneDisplay}</a></li>
        <li>E-mail : <ToFill what="adresse e-mail" /></li>
        <li>Responsable de la publication : <ToFill what="nom et prénom" /></li>
      </ul>

      <h2>Hébergeur</h2>
      <p>Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis. netlify.com</p>

      <h2>Contenu</h2>
      <p>
        La carte et les prix sont donnés à titre indicatif : le montant est confirmé par la
        pizzeria à la commande.
      </p>
    </LegalPage>
  );
}
