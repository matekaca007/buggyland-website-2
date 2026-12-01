"use client";

import { MessageCircle, ShieldCheck } from "lucide-react";
import { useTranslations } from "@/lib/language-context";
import { PRICES, fmt, priceStrings, REQUEST_WHATSAPP } from "@/data/prices";

type Row = [string, string];

function PriceCard({ title, note, rows }: { title: string; note: string; rows: Row[] }) {
  return (
    <div className="flex flex-col gap-4 p-5 rounded-2xl bg-brand-gray-900/80 border border-brand-gray-800 hover:border-brand-gold/50 transition-colors">
      <div>
        <h3 className="font-heading font-bold uppercase text-brand-white text-xl tracking-tight">{title}</h3>
        <p className="text-xs font-semibold text-brand-gold mt-0.5">{note}</p>
      </div>
      <ul className="flex flex-col divide-y divide-brand-gray-800/80">
        {rows.map(([label, price]) => (
          <li key={label} className="flex items-baseline justify-between gap-3 py-2">
            <span className="text-sm text-brand-gray-300">{label}</span>
            <span className="font-heading font-bold text-lg text-brand-white whitespace-nowrap">{price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PricesSection() {
  const { locale } = useTranslations();
  const s = priceStrings(locale);

  const cards = [
    {
      title: s.quad,
      note: s.onePerson,
      rows: [
        ...PRICES.quadHours.map(([h, p]) => [s.hours(h), fmt(p)] as Row),
        [s.extraHour, `+${fmt(PRICES.quadExtraHour)}`] as Row,
      ],
    },
    { title: s.amateur, note: s.onePerson, rows: [[s.perHour, fmt(PRICES.amateurHour)] as Row] },
    { title: s.pro, note: s.proSeats, rows: [[s.perHour, fmt(PRICES.proHour)] as Row] },
    {
      title: s.quadDays,
      note: s.onePerson,
      rows: PRICES.quadDays.map(([d, p]) => [s.days(d), fmt(p)] as Row),
    },
  ];

  return (
    <section id="prices" className="py-20 lg:py-28 bg-brand-black relative" aria-labelledby="prices-heading">
      <div className="section-container">
        <div className="max-w-3xl mb-10 lg:mb-12">
          <span className="section-label mb-3">{s.label}</span>
          <h2 id="prices-heading" className="section-heading mt-2 mb-4">{s.heading}</h2>
          <p className="text-brand-gray-300 text-base lg:text-lg">{s.sub}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
          {cards.map((c) => (
            <PriceCard key={c.title} {...c} />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-brand-gray-900/60 border border-brand-gold/25">
          <div>
            <h3 className="font-heading font-bold uppercase text-brand-white text-lg tracking-tight">{s.requestTitle}</h3>
            <p className="text-sm text-brand-gray-300">{s.onRequest}</p>
          </div>
          <a
            href={REQUEST_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary justify-center text-sm py-3 px-5 self-stretch sm:self-auto"
          >
            <MessageCircle size={17} />
            <span>{s.requestCta}</span>
          </a>
        </div>

        <p className="flex items-center gap-2 mt-5 text-xs sm:text-sm text-brand-gray-300">
          <ShieldCheck size={16} className="text-brand-gold flex-shrink-0" />
          <span>{s.included}</span>
        </p>
      </div>
    </section>
  );
}
