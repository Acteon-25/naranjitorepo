"use client";

import React from "react";
import {
  Calendar,
  Clock,
  MapPin,
  MessageSquarePlus,
  Settings,
  Sparkles,
  Database,
  HardDrive,
} from "lucide-react";
import {
  FloatingNaranjitoDecorations,
  NaranjitoMascot,
  PromartOrangeSliceIcon,
} from "@/components/NaranjitoArtwork";
import type { EventConfig, StorageBackendMode } from "@/types/naranjito";

interface HeroSectionProps {
  config: EventConfig;
  backendMode: StorageBackendMode;
  totalMessages: number;
  onOpenAdmin: () => void;
}

export function HeroSection({
  config,
  backendMode,
  totalMessages,
  onOpenAdmin,
}: HeroSectionProps) {
  const accent = config.accentColor || "#FF6B00";

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="relative overflow-hidden bg-white border-b border-neutral-100">
      {config.showDecorations && (
        <FloatingNaranjitoDecorations accentColor={accent} />
      )}

      {/* Barra superior */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-5 pb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-2 rounded-2xl px-3.5 py-2 text-white shadow-sm"
            style={{ backgroundColor: accent }}
          >
            <PromartOrangeSliceIcon className="w-5 h-5" accentColor="#FFFFFF" />
            <span className="font-display font-bold tracking-tight text-sm sm:text-base">
              PROMART · Naranjito
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${
              backendMode === "supabase"
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-[#F4F5F7] text-neutral-600 border-neutral-200"
            }`}
            title={
              backendMode === "supabase"
                ? "Conectado en vivo con Supabase"
                : backendMode === "local-fallback"
                  ? "Supabase pendiente de tablas: usando respaldo local"
                  : "Guardando en localStorage (listo para conectar Supabase)"
            }
          >
            {backendMode === "supabase" ? (
              <>
                <Database className="w-3.5 h-3.5" />
                En vivo · Supabase
              </>
            ) : (
              <>
                <HardDrive className="w-3.5 h-3.5" />
                Modo Local
              </>
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenAdmin}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/90 backdrop-blur px-4 py-2 text-xs sm:text-sm font-semibold text-[#222222] shadow-sm hover:border-neutral-300 hover:bg-[#F4F5F7] transition-all cursor-pointer"
        >
          <Settings className="w-4 h-4" style={{ color: accent }} />
          <span>Configurar Evento</span>
        </button>
      </div>

      {/* Contenido principal del Hero */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold"
              style={{
                backgroundColor: `${accent}15`,
                color: accent,
              }}
            >
              <Sparkles className="w-4 h-4" />
              <span>Evento Corporativo Promart Homecenter</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#222222] leading-[1.12]">
              {config.title}
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
              {config.subtitle}
            </p>

            {/* Mensaje de bienvenida destacado */}
            <div
              className="rounded-2xl border bg-[#F4F5F7]/80 p-4 sm:p-5 text-sm sm:text-base text-[#222222]"
              style={{ borderColor: `${accent}30` }}
            >
              <p className="leading-relaxed">{config.welcomeMessage}</p>
            </div>

            {/* Metadatos logísticos */}
            <div className="flex flex-wrap gap-3 pt-1">
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#F4F5F7] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#222222]">
                <Calendar className="w-4 h-4 shrink-0" style={{ color: accent }} />
                <span>{config.eventDate}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#F4F5F7] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#222222]">
                <Clock className="w-4 h-4 shrink-0" style={{ color: accent }} />
                <span>{config.eventTime}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#F4F5F7] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#222222]">
                <MapPin className="w-4 h-4 shrink-0" style={{ color: accent }} />
                <span>{config.eventLocation}</span>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("participar")}
                className="inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                style={{
                  backgroundColor: accent,
                  boxShadow: `0 12px 24px -8px ${accent}70`,
                }}
              >
                <MessageSquarePlus className="w-5 h-5" />
                <span>Dejar un mensaje</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("muro")}
                className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-5 py-3.5 text-sm sm:text-base font-semibold text-[#222222] hover:bg-[#F4F5F7] transition-colors cursor-pointer"
              >
                <span>Ver el muro</span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  {totalMessages}
                </span>
              </button>
            </div>
          </div>

          {/* Tarjeta visual de Naranjito */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm rounded-3xl bg-[#F4F5F7] p-6 sm:p-8 border border-neutral-200/80 shadow-xl shadow-black/5">
              <div
                className="absolute inset-0 rounded-3xl naranjito-dot-pattern opacity-60"
                aria-hidden="true"
              />
              <div className="relative flex flex-col items-center text-center">
                <div className="animate-float-slow">
                  <NaranjitoMascot
                    className="w-48 h-48 sm:w-56 sm:h-56 drop-shadow-md"
                    accentColor={accent}
                  />
                </div>
                <div className="mt-2 rounded-2xl bg-white px-4 py-3 shadow-sm border border-neutral-100 w-full">
                  <p className="font-display font-bold text-sm text-[#222222]">
                    ¡Hola, soy Naranjito!
                  </p>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    {config.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
