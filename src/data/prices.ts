// Buggyland price list (GEL, per vehicle). Must match the CRM (buggyland-crm/src/lib/pricing.ts) and the bots.
// Same file in atvgeorgia-ge and tbilisioffroad-ge: change both when a price changes.
import type { Locale } from "@/lib/dictionaries";

export const PRICES = {
  quadHours: [
    [1, 180],
    [2, 310],
    [3, 400],
  ] as const,
  quadExtraHour: 100,
  quadDays: [
    [1, 1000],
    [2, 1700],
    [3, 2100],
  ] as const,
  amateurHour: 250,
  proHour: 540,
};

/** "From" price on each tour card, same order as SITE_DATA.tours. null = price on request. */
export const TOUR_FROM: readonly (number | null)[] = [180, 1700, null];

export const fmt = (n: number) => `${n.toLocaleString("en-US")} ₾`;

const STRINGS = {
  en: {
    label: "Prices",
    heading: "Clear Prices, No Surprises",
    sub: "Price per vehicle, in GEL. Minimum 2 vehicles, or 1 Pro buggy.",
    quad: "Quad / ATV",
    amateur: "Amateur Buggy",
    pro: "Pro Buggy",
    quadDays: "Quad by the Day",
    onePerson: "1 person",
    proSeats: "up to 3 guests",
    perHour: "per hour",
    hours: (h: number) => `${h} hour${h > 1 ? "s" : ""}`,
    days: (d: number) => `${d} day${d > 1 ? "s" : ""}`,
    extraHour: "Each extra hour",
    requestTitle: "Jeep · Night & Winter Tours",
    onRequest: "Price on request",
    requestCta: "Ask on WhatsApp",
    included: "Included: helmet, goggles, gloves and rain suit.",
    from: (p: string) => `From ${p}`,
  },
  ka: {
    label: "ფასები",
    heading: "ფასები სიურპრიზების გარეშე",
    sub: "ფასი ერთ მანქანაზე, ლარში. მინიმუმ 2 მანქანა, ან 1 Pro ბაგი.",
    quad: "კვადროციკლი",
    amateur: "სამოყვარულო ბაგი",
    pro: "Pro ბაგი",
    quadDays: "კვადროციკლი დღით",
    onePerson: "1 ადამიანი",
    proSeats: "მაქს. 3 სტუმარი",
    perHour: "საათში",
    hours: (h: number) => `${h} საათი`,
    days: (d: number) => `${d} დღე`,
    extraHour: "ყოველი დამატებითი საათი",
    requestTitle: "ჯიპი · ღამის და ზამთრის ტურები",
    onRequest: "ფასი მოთხოვნით",
    requestCta: "მოგვწერეთ WhatsApp-ზე",
    included: "ფასში შედის: ჩაფხუტი, სათვალე, ხელთათმანები და საწვიმარი.",
    from: (p: string) => `${p}-დან`,
  },
  ru: {
    label: "Цены",
    heading: "Честные цены без сюрпризов",
    sub: "Цена за одну машину, в лари. Минимум 2 машины или 1 Pro багги.",
    quad: "Квадроцикл",
    amateur: "Любительский багги",
    pro: "Pro багги",
    quadDays: "Квадроцикл на дни",
    onePerson: "1 человек",
    proSeats: "до 3 гостей",
    perHour: "в час",
    hours: (h: number) => `${h} ${h === 1 ? "час" : "часа"}`,
    days: (d: number) => `${d} ${d === 1 ? "день" : "дня"}`,
    extraHour: "Каждый доп. час",
    requestTitle: "Джип · ночные и зимние туры",
    onRequest: "Цена по запросу",
    requestCta: "Написать в WhatsApp",
    included: "В цену входит: шлем, очки, перчатки и дождевик.",
    from: (p: string) => `от ${p}`,
  },
};

export const priceStrings = (locale: Locale) => STRINGS[locale] ?? STRINGS.en;

export const REQUEST_WHATSAPP = `https://wa.me/995501100120?text=${encodeURIComponent(
  "Hi Buggyland! I'd like a price for a jeep / night / winter tour",
)}`;

/** Real Google numbers (checked on Google Maps 2026-12-01). Update when they change. */
export const GOOGLE_RATING = "4.7";
export const GOOGLE_REVIEWS = 37;
