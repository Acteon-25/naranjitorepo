"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Send,
  User,
  VenetianMask,
  Flame,
  Award,
  Sparkles,
  PartyPopper,
} from "lucide-react";
import {
  AnonymousNaranjitoAvatar,
  NaranjitoSectionBackground,
} from "@/components/NaranjitoArtwork";
import { MESSAGE_TAGS } from "@/lib/defaults";
import type { MessageTag } from "@/types/naranjito";

interface MessageFormProps {
  accentColor: string;
  onSubmitMessage: (payload: {
    content: string;
    isAnonymous: boolean;
    authorName: string;
    authorRole: string;
    tag: MessageTag;
  }) => Promise<boolean>;
}

const MAX_LENGTH = 280;

const TAG_ICONS: Record<MessageTag, React.ElementType> = {
  "¡A darle con todo!": Flame,
  "Orgullo Promart": Award,
  "Buena vibra": Sparkles,
  Felicitaciones: PartyPopper,
};

interface SideCharacter {
  name: string;
  src: string;
  tiltClass: string;
  darkBg?: boolean;
}

const LEFT_CHARACTERS: SideCharacter[] = [
  {
    name: "Jazmín",
    src: "/fotos/jminwite.jpeg",
    tiltClass: "-rotate-2 hover:rotate-0",

  },
  {
    name: "Maritza",
    src: "/fotos/maritza.jpeg",
    tiltClass: "rotate-2 hover:rotate-0",
  },
];

const RIGHT_CHARACTERS: SideCharacter[] = [
  {
    name: "Melissa",
    src: "/fotos/melissa.jpeg",
    tiltClass: "rotate-2 hover:rotate-0",
  },
  {
    name: "Pilar",
    src: "/fotos/pilar.jpeg",
    tiltClass: "-rotate-2 hover:rotate-0",
  },
];

function TeamCharacterCard({
  character,
  accentColor,
}: {
  character: SideCharacter;
  accentColor: string;
}) {
  return (
    <div
      className={`group relative rounded-3xl p-2 border border-orange-200/70 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${character.tiltClass} ${character.darkBg ? "bg-[#141414]" : "bg-white"
        }`}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
        <Image
          src={character.src}
          alt={character.name}
          fill
          sizes="(max-width: 1024px) 25vw, 180px"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-2 flex items-center justify-center">
        <span
          className="inline-flex items-center rounded-full px-3 py-0.5 text-xs font-bold text-white shadow-xs"
          style={{ backgroundColor: accentColor }}
        >
          {character.name}
        </span>
      </div>
    </div>
  );
}

export function MessageForm({
  accentColor,
  onSubmitMessage,
}: MessageFormProps) {
  const [content, setContent] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [authorRole, setAuthorRole] = useState("");
  const [selectedTag, setSelectedTag] =
    useState<MessageTag>("¡A darle con todo!");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const remaining = MAX_LENGTH - content.length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!content.trim()) {
      setErrorMsg("Escribe un mensaje antes de publicarlo en el muro.");
      return;
    }

    if (!isAnonymous && !authorName.trim()) {
      setErrorMsg(
        "Ingresa tu nombre o cambia el modo a 'Publicar como Anónimo'.",
      );
      return;
    }

    setSubmitting(true);
    const ok = await onSubmitMessage({
      content: content.trim(),
      isAnonymous,
      authorName: authorName.trim(),
      authorRole: authorRole.trim(),
      tag: selectedTag,
    });
    setSubmitting(false);

    if (ok) {
      setContent("");
      setErrorMsg("");
    }
  };

  return (
    <section
      id="participar"
      className="relative overflow-hidden py-12 sm:py-16 bg-white"
    >
      <NaranjitoSectionBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 max-w-2xl mx-auto rounded-3xl bg-white/80 backdrop-blur-xs px-6 py-4 border border-white/80 shadow-xs">
          <span
            className="inline-block text-xs font-bold uppercase tracking-wider mb-1.5"
            style={{ color: accentColor }}
          >
            Tu voz enciende el evento
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            Participa en el Muro de Mensajes
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-2">
            Comparte un saludo, agradecimiento o mensaje motivador al instante.
          </p>
        </div>

        {/* Tira compacta visible en móvil/tablet */}
        <div className="grid grid-cols-4 gap-2.5 max-w-md mx-auto mb-6 lg:hidden">
          {[...LEFT_CHARACTERS, ...RIGHT_CHARACTERS].map((char) => (
            <TeamCharacterCard
              key={char.name}
              character={char}
              accentColor={accentColor}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Costado izquierdo (desktop): Jazmín y Maritza */}
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-6">
            {LEFT_CHARACTERS.map((char) => (
              <TeamCharacterCard
                key={char.name}
                character={char}
                accentColor={accentColor}
              />
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 rounded-3xl bg-[#F4F5F7] p-5 sm:p-8 border border-neutral-200/80 shadow-sm space-y-6"
          >
            {/* Toggle Con nombre vs Anónimo */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
                ¿Cómo deseas publicar?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsAnonymous(false);
                    setErrorMsg("");
                  }}
                  className={`flex items-center gap-3 rounded-2xl p-3.5 border text-left transition-all cursor-pointer ${!isAnonymous
                    ? "bg-white shadow-sm border-transparent ring-2"
                    : "bg-white/60 border-neutral-200 text-neutral-600 hover:bg-white"
                    }`}
                  style={
                    !isAnonymous
                      ? ({ "--tw-ring-color": accentColor } as React.CSSProperties)
                      : undefined
                  }
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: !isAnonymous ? accentColor : "#E5E7EB",
                      color: !isAnonymous ? "#FFFFFF" : "#525252",
                    }}
                  >
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-[#222222]">
                      Publicar con mi nombre
                    </p>
                    <p className="text-xs text-neutral-500">
                      Muestra tu nombre y área opcional
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsAnonymous(true);
                    setErrorMsg("");
                  }}
                  className={`flex items-center gap-3 rounded-2xl p-3.5 border text-left transition-all cursor-pointer ${isAnonymous
                    ? "bg-white shadow-sm border-transparent ring-2"
                    : "bg-white/60 border-neutral-200 text-neutral-600 hover:bg-white"
                    }`}
                  style={
                    isAnonymous
                      ? ({ "--tw-ring-color": accentColor } as React.CSSProperties)
                      : undefined
                  }
                >
                  <AnonymousNaranjitoAvatar
                    className="w-10 h-10 shrink-0"
                    accentColor={accentColor}
                  />
                  <div>
                    <p className="font-display font-bold text-sm text-[#222222]">
                      Publicar como Anónimo
                    </p>
                    <p className="text-xs text-neutral-500">
                      Aparecerás como &quot;Naranjito Anónimo&quot;
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Campos condicionales de Nombre y Área */}
            {!isAnonymous ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-pop-in">
                <div>
                  <label
                    htmlFor="author-name"
                    className="block text-xs font-semibold text-[#222222] mb-1.5"
                  >
                    Tu Nombre <span style={{ color: accentColor }}>*</span>
                  </label>
                  <input
                    id="author-name"
                    type="text"
                    maxLength={60}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Ej. Andrea Torres"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-[#222222] placeholder:text-neutral-400 focus:outline-none focus:ring-2"
                    style={
                      { "--tw-ring-color": accentColor } as React.CSSProperties
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="author-role"
                    className="block text-xs font-semibold text-[#222222] mb-1.5"
                  >
                    Área / Tienda / Cargo{" "}
                    <span className="text-neutral-400 font-normal">(opcional)</span>
                  </label>
                  <input
                    id="author-role"
                    type="text"
                    maxLength={70}
                    value={authorRole}
                    onChange={(e) => setAuthorRole(e.target.value)}
                    placeholder="Ej. Asesora de Ventas · Chorrillos"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-[#222222] placeholder:text-neutral-400 focus:outline-none focus:ring-2"
                    style={
                      { "--tw-ring-color": accentColor } as React.CSSProperties
                    }
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 border border-orange-100 animate-pop-in">
                <VenetianMask className="w-5 h-5 shrink-0" style={{ color: accentColor }} />
                <p className="text-xs sm:text-sm text-neutral-600">
                  Tu mensaje se publicará con el nombre{" "}
                  <strong className="text-[#222222]">Naranjito Anónimo</strong> y
                  un avatar especial de incógnito.
                </p>
              </div>
            )}

            {/* Campo de mensaje con contador */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="wall-message-input"
                  className="block text-xs font-semibold text-[#222222]"
                >
                  Tu mensaje para el equipo{" "}
                  <span style={{ color: accentColor }}>*</span>
                </label>
                <span
                  className={`text-xs font-semibold ${remaining <= 30 ? "text-amber-600" : "text-neutral-500"
                    }`}
                >
                  {content.length}/{MAX_LENGTH} caracteres
                </span>
              </div>

              <textarea
                id="wall-message-input"
                rows={4}
                maxLength={MAX_LENGTH}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Escribe aquí tus buenos deseos, agradecimientos o energía naranja para Promart..."
                className="w-full rounded-2xl border border-neutral-200 bg-white p-4 text-sm sm:text-base text-[#222222] placeholder:text-neutral-400 focus:outline-none focus:ring-2 resize-none"
                style={{ "--tw-ring-color": accentColor } as React.CSSProperties}
              />
            </div>

            {/* Selector de etiqueta / reacción */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2.5">
                Elige una etiqueta de reacción
              </label>
              <div className="flex flex-wrap gap-2.5">
                {MESSAGE_TAGS.map((tagObj) => {
                  const Icon = TAG_ICONS[tagObj.label];
                  const isSelected = selectedTag === tagObj.label;

                  return (
                    <button
                      key={tagObj.label}
                      type="button"
                      onClick={() => setSelectedTag(tagObj.label)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${isSelected
                        ? "text-white border-transparent shadow-sm scale-[1.02]"
                        : "bg-white text-[#222222] border-neutral-200 hover:bg-neutral-50"
                        }`}
                      style={
                        isSelected ? { backgroundColor: accentColor } : undefined
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tagObj.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs sm:text-sm font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            {/* Botón enviar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <p className="text-xs text-neutral-500">
                Tu mensaje aparecerá al instante en el muro en vivo.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  backgroundColor: accentColor,
                  boxShadow: `0 10px 20px -8px ${accentColor}75`,
                }}
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? "Publicando..." : "Publicar en el Muro"}</span>
              </button>
            </div>
          </form>

          {/* Costado derecho (desktop): Melissa y Pilar */}
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-6">
            {RIGHT_CHARACTERS.map((char) => (
              <TeamCharacterCard
                key={char.name}
                character={char}
                accentColor={accentColor}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
