"use client";

import React, { useMemo, useState } from "react";
import {
  Flame,
  Award,
  Sparkles,
  PartyPopper,
  HandHeart,
  MessageCircle,
  Filter,
} from "lucide-react";
import {
  AnonymousNaranjitoAvatar,
  NaranjitoSectionBackground,
} from "@/components/NaranjitoArtwork";
import { MESSAGE_TAGS } from "@/lib/defaults";
import type { MessageTag, WallFilter, WallMessage } from "@/types/naranjito";

interface MessageWallProps {
  messages: WallMessage[];
  likedIds: string[];
  accentColor: string;
  onToggleLike: (id: string) => void;
}

const TAG_ICONS: Record<MessageTag, React.ElementType> = {
  "¡A darle con todo!": Flame,
  "Orgullo Promart": Award,
  "Buena vibra": Sparkles,
  Felicitaciones: PartyPopper,
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

const SHORT_MONTHS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

function formatDateLabel(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "Reciente";
    const day = String(date.getDate()).padStart(2, "0");
    const month = SHORT_MONTHS[date.getMonth()] ?? "";
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${day} ${month} · ${hours}:${minutes}`;
  } catch {
    return "Reciente";
  }
}

export function MessageWall({
  messages,
  likedIds,
  accentColor,
  onToggleLike,
}: MessageWallProps) {
  const [filter, setFilter] = useState<WallFilter>("all");

  const counts = useMemo(() => {
    const anonymous = messages.filter((m) => m.isAnonymous).length;
    const named = messages.length - anonymous;
    return {
      all: messages.length,
      named,
      anonymous,
    };
  }, [messages]);

  const filteredMessages = useMemo(() => {
    if (filter === "named") return messages.filter((m) => !m.isAnonymous);
    if (filter === "anonymous") return messages.filter((m) => m.isAnonymous);
    return messages;
  }, [messages, filter]);

  const filterTabs: { id: WallFilter; label: string; count: number }[] = [
    { id: "all", label: "Todos", count: counts.all },
    { id: "named", label: "Con nombre", count: counts.named },
    { id: "anonymous", label: "Anónimos", count: counts.anonymous },
  ];

  return (
    <section
      id="muro"
      className="relative overflow-hidden py-12 sm:py-16 bg-[#F4F5F7] border-t border-neutral-200/70"
    >
      <NaranjitoSectionBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabecera del Muro + Filtros */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="rounded-2xl bg-white/80 backdrop-blur-xs px-5 py-3.5 border border-white/80 shadow-xs">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: accentColor }}>
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: accentColor }}
                />
                <span
                  className="relative inline-flex rounded-full h-2.5 w-2.5"
                  style={{ backgroundColor: accentColor }}
                />
              </span>
              <span>Muro Interactivo en Vivo</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
              Mensajes de la Comunidad Naranjito
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-neutral-200/80 shadow-xs">
            <span className="hidden sm:inline-flex items-center gap-1 pl-2.5 pr-1 text-xs font-semibold text-neutral-500">
              <Filter className="w-3.5 h-3.5" />
              Filtrar:
            </span>
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "text-white shadow-sm"
                      : "text-neutral-600 hover:bg-[#F4F5F7]"
                  }`}
                  style={active ? { backgroundColor: accentColor } : undefined}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-[#F4F5F7] text-neutral-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Estado vacío */}
        {filteredMessages.length === 0 ? (
          <div className="rounded-3xl bg-white border border-neutral-200/80 p-12 text-center shadow-sm">
            <div
              className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
            >
              <MessageCircle className="w-7 h-7" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#222222]">
              Aún no hay mensajes en esta vista
            </h3>
            <p className="text-sm text-neutral-500 mt-1 max-w-md mx-auto">
              Sé la primera persona en compartir buena energía o cambia el
              filtro para ver todos los mensajes publicados.
            </p>
          </div>
        ) : (
          /* Cuadrícula Masonry responsiva */
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {filteredMessages.map((msg) => {
              const tagMeta =
                MESSAGE_TAGS.find((t) => t.label === msg.tag) ??
                MESSAGE_TAGS[2];
              const TagIcon = TAG_ICONS[msg.tag] ?? Sparkles;
              const hasLiked = likedIds.includes(msg.id);

              return (
                <article
                  key={msg.id}
                  className="break-inside-avoid animate-pop-in rounded-3xl bg-white p-5 sm:p-6 border border-neutral-200/80 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Encabezado de autor */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      {msg.isAnonymous ? (
                        <AnonymousNaranjitoAvatar
                          className="w-11 h-11 shrink-0"
                          accentColor={accentColor}
                        />
                      ) : (
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0 shadow-xs"
                          style={{ backgroundColor: accentColor }}
                        >
                          {getInitials(msg.authorName)}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-sm sm:text-base text-[#222222] truncate">
                          {msg.authorName}
                        </h3>
                        <p className="text-xs text-neutral-500 truncate">
                          {msg.isAnonymous
                            ? "Participante anónimo"
                            : msg.authorRole || "Equipo Promart"}
                        </p>
                      </div>
                    </div>

                    <span
                      suppressHydrationWarning
                      className="text-[11px] font-medium text-neutral-400 shrink-0 pt-0.5"
                    >
                      {formatDateLabel(msg.createdAt)}
                    </span>
                  </div>

                  {/* Cuerpo del mensaje */}
                  <p className="text-sm sm:text-[15px] text-[#222222] leading-relaxed whitespace-pre-line mb-5">
                    {msg.content}
                  </p>

                  {/* Pie con etiqueta y botón de aplauso / me gusta */}
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-neutral-100">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${tagMeta.badgeBg} ${tagMeta.badgeText} ${tagMeta.borderColor}`}
                    >
                      <TagIcon className="w-3.5 h-3.5" />
                      <span>{msg.tag}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleLike(msg.id)}
                      aria-pressed={hasLiked}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all cursor-pointer active:scale-95 ${
                        hasLiked
                          ? "text-white border-transparent shadow-sm"
                          : "bg-[#F4F5F7] text-[#222222] border-neutral-200 hover:bg-orange-50"
                      }`}
                      style={
                        hasLiked ? { backgroundColor: accentColor } : undefined
                      }
                      title="Dar aplauso / Me gusta"
                    >
                      <HandHeart className="w-3.5 h-3.5" />
                      <span>{hasLiked ? "¡Aplaudido!" : "Aplaudir"}</span>
                      <span
                        className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] ${
                          hasLiked
                            ? "bg-white/25 text-white"
                            : "bg-white text-[#222222]"
                        }`}
                      >
                        {msg.likes}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
