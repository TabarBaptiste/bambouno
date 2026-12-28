/**
 * Avis Google de la pizzeria. La note (relevée le 28 décembre 2026) est à
 * remettre à jour à la main. Pour ajouter un avis : copier la phrase telle qu'elle est écrite sur la
 * fiche, avec le prénom de son auteur.
 */
export const googleReviews = {
  rating: "4,7",
  url: "https://www.google.com/maps/search/?api=1&query=Bambouno+pizza+Gros-Morne",
  /** Extraits d'avis positifs uniquement. */
  quotes: [
    {
      author: "Soukaina",
      text: "C’est la meilleure pizza de l’île ! La boucané est incroyable !",
    },
    {
      author: "Florent",
      text: "Les pizzas sont vraiment bien garnies. La pâte est bien travaillée, pas trop sèche, pas trop fine. Je recommande.",
    },
    {
      author: "Louis-Jean",
      text: "Un peu d’attente mais ça en vaut la peine. Ils nous ont même offert une boisson pour patienter. Je recommande sans hésiter !",
    },
    {
      author: "Stéphie",
      text: "Le cadre est sympathique, le personnel très accueillant et les pizzas que j’ai dégustées étaient succulentes.",
    },
    {
      author: "Dy",
      text: "Des pizzas d’excellentes qualités, une pâte cuite comme il faut, garniture généreuse, Personnel fort sympathique.",
    },
    {
      author: "William",
      text: "… une pizzeria de très grande qualité, une adresse à communiquer sans modération.",
    },
  ],
};
