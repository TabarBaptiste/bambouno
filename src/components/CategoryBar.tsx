"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { shortTitle, type MenuCategory } from "@/data/menu";

/**
 * Ligne (en px depuis le haut de la fenêtre) à partir de laquelle une
 * rubrique est « en cours » : sous le header (64) et cette barre (~57).
 */
const CURRENT_LINE = 160;

/** Durée pendant laquelle un clic sur une puce garde la main sur le suivi. */
const CLICK_LOCK_MS = 900;

/**
 * Barre de rubriques collée sous le header. La puce de la rubrique à l'écran
 * est mise en avant et se recentre toute seule : où qu'on soit dans la carte,
 * on saute à une autre rubrique sans remonter en haut de page.
 */
export function CategoryBar({ categories }: { categories: MenuCategory[] }) {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  // Vrai pendant le trajet d'un clic sur une puce. Un drapeau et une minuterie
  // plutôt qu'une comparaison d'heures : aucune dépendance à l'horloge.
  const locked = useRef(false);
  const unlockTimer = useRef<number | undefined>(undefined);
  const ids = categories.map((category) => category.id).join(",");

  const findCurrent = useCallback(() => {
    let current: string | null = null;
    for (const id of ids.split(",")) {
      const section = document.getElementById(id);
      if (!section) continue;
      if (section.getBoundingClientRect().top <= CURRENT_LINE) current = id;
      else break;
    }
    return current;
  }, [ids]);

  // Suit le défilement de la page (une évaluation par image au maximum).
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (locked.current) return;
      setActive(findCurrent());
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [findCurrent]);

  useEffect(() => () => window.clearTimeout(unlockTimer.current), []);

  // Côtés où des puces sont cachées : un fondu et une flèche le signalent.
  const [more, setMore] = useState({ left: false, right: false });
  useEffect(() => {
    const scroller = list.current;
    if (!scroller) return;
    const measure = () => {
      const left = scroller.scrollLeft > 4;
      const right = scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 4;
      setMore((current) =>
        current.left === left && current.right === right ? current : { left, right },
      );
    };
    measure();
    scroller.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      scroller.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [ids]);

  const slide = (direction: 1 | -1) => {
    const scroller = list.current;
    scroller?.scrollBy({ left: direction * scroller.clientWidth * 0.7, behavior: "smooth" });
  };

  // Recentre la puce active dans la barre, sans jamais faire défiler la page.
  useEffect(() => {
    const scroller = list.current;
    const chip = active ? scroller?.querySelector<HTMLElement>(`[data-rubrique="${active}"]`) : null;
    if (!scroller || !chip) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({
      left: chip.offsetLeft - (scroller.clientWidth - chip.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active]);

  const choose = (id: string) => {
    // Le défilement de la page traverse les rubriques intermédiaires : on fige
    // la puce choisie le temps du trajet, puis on la recale sur la réalité.
    setActive(id);
    locked.current = true;
    // Un second clic repart pour une durée complète : on annule la précédente.
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      locked.current = false;
      setActive(findCurrent());
    }, CLICK_LOCK_MS + 50);
  };

  const chip =
    "inline-flex min-h-10 items-center whitespace-nowrap rounded-full border px-3.5 font-heading text-sm font-semibold uppercase tracking-wide transition-colors";

  return (
    <div className="sticky top-16 z-20 border-b border-hairline bg-ink short:static">
      <nav aria-label="Aller à une rubrique" className="relative mx-auto max-w-5xl">
        <ul
          ref={list}
          className="flex scroll-px-12 gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => (
            <li key={category.id} className="shrink-0">
              <a
                href={`#${category.id}`}
                data-rubrique={category.id}
                aria-current={active === category.id ? "true" : undefined}
                onClick={() => choose(category.id)}
                className={`${chip} ${
                  active === category.id
                    ? "border-red-cta bg-red-cta text-white"
                    : "border-control text-white hover:border-red"
                }`}
              >
                {shortTitle(category)}
              </a>
            </li>
          ))}
        </ul>
        {/*
          Raccourcis pour la souris et le doigt, hors tabulation : au clavier,
          le focus d'une puce fait déjà défiler la barre.
        */}
        {([-1, 1] as const).map((direction) =>
          (direction < 0 ? more.left : more.right) ? (
            <button
              key={direction}
              type="button"
              tabIndex={-1}
              aria-hidden
              data-fleche={direction < 0 ? "gauche" : "droite"}
              onClick={() => slide(direction)}
              className={`absolute inset-y-0 flex w-12 items-center text-2xl text-white ${
                direction < 0
                  ? "left-0 justify-start bg-gradient-to-r from-ink from-50% to-transparent pl-2"
                  : "right-0 justify-end bg-gradient-to-l from-ink from-50% to-transparent pr-2"
              }`}
            >
              {direction < 0 ? "‹" : "›"}
            </button>
          ) : null,
        )}
      </nav>
    </div>
  );
}
