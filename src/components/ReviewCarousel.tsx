"use client";

import { useEffect, useRef, useState } from "react";

/** Temps de lecture d'un avis avant de passer au suivant. */
const DELAY_MS = 6000;

/**
 * Avis qui défilent seuls, et au doigt. Le défilement automatique s'arrête au
 * survol, au focus, sur le bouton pause (WCAG 2.2.2) et si l'appareil demande
 * moins d'animations.
 */
export function ReviewCarousel({ quotes }: { quotes: { author: string; text: string }[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [stopped, setStopped] = useState(false);
  const [held, setHeld] = useState(false);
  // Faux quand tous les avis tiennent à l'écran : rien à faire défiler.
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const measure = () => {
      const scroller = list.current;
      if (scroller) setOverflows(scroller.scrollWidth > scroller.clientWidth + 4);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [quotes]);

  useEffect(() => {
    if (!overflows || stopped || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const scroller = list.current;
      const card = scroller?.firstElementChild as HTMLElement | null;
      if (!scroller || !card) return;
      const atEnd = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 4;
      // 16 : l'espace entre deux cartes (gap-4).
      scroller.scrollTo({
        left: atEnd ? 0 : scroller.scrollLeft + card.offsetWidth + 16,
        behavior: "smooth",
      });
    }, DELAY_MS);
    return () => window.clearInterval(timer);
  }, [overflows, stopped, held]);

  return (
    // Survol et focus ne font que suspendre le défilement : rien à activer ici.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {/* Zone focalisable : au clavier, les flèches la font défiler. */}
      <ul
        ref={list}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={overflows ? 0 : undefined}
        aria-label="Avis Google"
        className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {quotes.map((quote) => (
          <li
            key={quote.author}
            className="w-[85%] shrink-0 snap-start rounded-card border border-hairline bg-surface p-5 sm:w-80"
          >
            <figure>
              <blockquote className="text-sm leading-relaxed text-white">« {quote.text} »</blockquote>
              <figcaption className="mt-3 text-sm text-muted">{quote.author}, avis Google</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {overflows ? (
        <button
          type="button"
          onClick={() => setStopped((value) => !value)}
          aria-label={stopped ? "Reprendre le défilement des avis" : "Mettre les avis en pause"}
          className="mt-3 flex size-11 items-center justify-center rounded-full border border-control text-white transition-colors hover:border-red"
        >
          <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-4">
            <path d={stopped ? "M7 4v16l13-8z" : "M6 4h4v16H6zm8 0h4v16h-4z"} />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
