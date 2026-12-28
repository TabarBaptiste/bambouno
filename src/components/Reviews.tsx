import { NewTabHint } from "@/components/NewTabHint";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { SectionTitle } from "@/components/SectionTitle";
import { googleReviews } from "@/data/reviews";

export function Reviews() {
  const { rating, url, quotes } = googleReviews;
  return (
    <section id="avis" aria-labelledby="avis-titre" className="border-t border-hairline py-16">
      <div className="mx-auto max-w-5xl px-4">
        <SectionTitle id="avis-titre" prefix="Avis" accent="clients" />
        <p className="mt-6 text-white">
          <span className="font-heading text-4xl font-semibold">{rating}/5</span>{" "}
          <span className="text-muted">sur Google</span>
        </p>
        <ReviewCarousel quotes={quotes} />
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6 text-sm">
          Voir les avis sur Google
          <NewTabHint />
        </a>
      </div>
    </section>
  );
}
