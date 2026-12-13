"use client";

import React from "react";
import { CalendarClock, Gift, PartyPopper, Check } from "lucide-react";
import type { EventConfig } from "@/types/naranjito";

interface EventDetailsSectionProps {
  config: EventConfig;
}

const CARD_ICONS = [CalendarClock, PartyPopper, Gift];

export function EventDetailsSection({ config }: EventDetailsSectionProps) {
  const accent = config.accentColor || "#FF6B00";

  return (
    <section
      id="detalles"
      className="py-12 sm:py-16 bg-[#F4F5F7] border-b border-neutral-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-wider mb-1.5"
              style={{ color: accent }}
            >
              Todo lo que debes saber
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
              Detalles del Evento
            </h2>
          </div>
          <p className="text-sm text-neutral-600 max-w-md">
            Consulta el cronograma, la dinámica de participación y las sorpresas
            preparadas para todo el equipo Promart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {config.details.map((card, index) => {
            const Icon = CARD_ICONS[index % CARD_ICONS.length];
            return (
              <article
                key={card.id}
                className="group rounded-3xl bg-white p-6 shadow-sm border border-neutral-200/70 hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold"
                    style={{
                      backgroundColor: `${accent}14`,
                      color: accent,
                    }}
                  >
                    {card.badge}
                  </span>
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-sm"
                    style={{ backgroundColor: accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-[#222222] mb-4">
                  {card.title}
                </h3>

                <ul className="space-y-3">
                  {card.items.map((item, idx) => (
                    <li
                      key={`${card.id}-${idx}`}
                      className="flex items-start gap-2.5 text-sm text-neutral-600 leading-relaxed"
                    >
                      <span
                        className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `${accent}16`,
                          color: accent,
                        }}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
