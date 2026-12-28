import { menu, resolveLine } from "@/data/menu";
import { normalize } from "@/lib/search";
import { site } from "@/data/site";

export type CartLine = { id: string; quantity: number };

/** Ne garde que des lignes qui existent encore à la carte et des quantités saines. */
export function sanitize(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (typeof entry !== "object" || entry === null) return [];
    const { id, quantity } = entry as Partial<CartLine>;
    if (typeof id !== "string" || !resolveLine(id)) return [];
    if (typeof quantity !== "number" || !Number.isFinite(quantity)) return [];
    const clamped = Math.min(Math.max(Math.floor(quantity), 1), 99);
    return [{ id, quantity: clamped }];
  });
}

/**
 * Nom complet d'un plat : « Pizza sucrée À la banane », « Crêpe salée
 * Crevettes à la crème ». Le type n'est pas répété quand le nom le contient
 * déjà (« Bière Lorraine 25 cl »).
 */
export function orderName(id: string): string {
  const line = resolveLine(id);
  if (!line) return "";
  const { item, category, extra } = line;
  const label = category.orderLabel;
  const name =
    !label || normalize(item.name).startsWith(normalize(label))
      ? item.name
      : `${label} ${item.name}`;
  return extra ? `${name}, supplément ${extra.name.toLowerCase()}` : name;
}

/** Rang de chaque plat dans la carte (rubrique, puis ordre dans la rubrique). */
const menuRank: Record<string, number> = Object.fromEntries(
  menu.flatMap((category) => category.items).map((item, index) => [item.id, index]),
);

/** Le plat seul d'abord, puis ses versions avec supplément, dans l'ordre de la carte. */
function rankOf(id: string): number {
  const [itemId, extraId] = id.split("+");
  const base = (menuRank[itemId] ?? Infinity) * 10;
  if (!extraId) return base;
  const extras = resolveLine(id)?.category.extras ?? [];
  return base + 1 + extras.findIndex((extra) => extra.id === extraId);
}

/**
 * Lignes rangées dans l'ordre de la carte : pizzas ensemble, puis friands…,
 * quel que soit l'ordre des ajouts. Plus simple à lire pour le restaurant.
 */
export function sortByMenu(lines: CartLine[]): CartLine[] {
  return [...lines].sort(
    (a, b) => rankOf(a.id) - rankOf(b.id),
  );
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => {
    const resolved = resolveLine(line.id);
    if (!resolved) return sum;
    return sum + (resolved.item.price + (resolved.extra?.price ?? 0)) * line.quantity;
  }, 0);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

/** Longueur maximale du prénom : au-delà, c'est une erreur de saisie. */
export const MAX_NAME_LENGTH = 40;

/** Prénom nettoyé : espaces superflus retirés, longueur bornée. */
export function cleanName(name: string): string {
  return name.replace(/\s+/g, " ").trim().slice(0, MAX_NAME_LENGTH);
}

export const MAX_PHONE_LENGTH = 20;
export const MAX_REMARKS_LENGTH = 200;

/** Champs facultatifs du panier, repris dans le message s'ils sont remplis. */
export type OrderDetails = { phone?: string; remarks?: string };

/**
 * Message pré-rempli pour WhatsApp. Le prénom permet au restaurant
 * d'appeler le client au retrait ; l'heure se règle dans la conversation.
 * Pas de prix : c'est le restaurant qui confirme le montant. Liste à plat,
 * dans l'ordre de la carte, chaque plat précédé de son type pour se lire seul.
 */
export function buildOrderMessage(
  lines: CartLine[],
  name = "",
  { phone = "", remarks = "" }: OrderDetails = {},
): string {
  const rows = sortByMenu(lines)
    .map((line) => {
      if (!resolveLine(line.id)) return null;
      return `• ${line.quantity} × ${orderName(line.id)}`;
    })
    .filter(Boolean);

  const firstName = cleanName(name);
  const greeting = firstName
    ? `Bonjour ${site.name}, c'est ${firstName}`
    : `Bonjour ${site.name}`;

  if (rows.length === 0) {
    return `${greeting}\n\nJe voudrais passer une commande.`;
  }

  const callback = phone.trim().slice(0, MAX_PHONE_LENGTH);
  const note = remarks.trim().slice(0, MAX_REMARKS_LENGTH);
  const extras = [
    ...(note ? [`Remarques : ${note}`] : []),
    ...(callback ? [`Téléphone de rappel : ${callback}`] : []),
  ];

  return [
    greeting,
    "",
    "Je voudrais commander :",
    ...rows,
    "",
    ...(extras.length ? [...extras, ""] : []),
    "À quelle heure puis-je venir récupérer ?",
  ].join("\n");
}

export function whatsappUrl(lines: CartLine[], name = "", details: OrderDetails = {}): string {
  const text = buildOrderMessage(lines, name, details);
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
