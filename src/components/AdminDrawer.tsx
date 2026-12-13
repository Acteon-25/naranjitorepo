"use client";

import React, { useState } from "react";
import {
  X,
  Lock,
  Unlock,
  Save,
  RotateCcw,
  Trash2,
  Download,
  FileJson,
  Palette,
  SlidersHorizontal,
  MessageSquare,
  Database,
  AlertTriangle,
} from "lucide-react";
import { ORANGE_PRESETS } from "@/lib/defaults";
import {
  exportMessagesAsCsv,
  exportMessagesAsJson,
} from "@/lib/storage";
import type {
  EventConfig,
  StorageBackendMode,
  WallMessage,
} from "@/types/naranjito";

interface AdminDrawerProps {
  config: EventConfig;
  messages: WallMessage[];
  backendMode: StorageBackendMode;
  supabaseError?: string;
  onClose: () => void;
  onSaveConfig: (nextConfig: EventConfig) => Promise<void>;
  onDeleteMessage: (id: string) => Promise<void>;
  onClearWall: () => Promise<void>;
  onRestoreDefaults: () => Promise<EventConfig>;
}

type DrawerTab = "evento" | "apariencia" | "muro";

export function AdminDrawer({
  config,
  messages,
  backendMode,
  supabaseError,
  onClose,
  onSaveConfig,
  onDeleteMessage,
  onClearWall,
  onRestoreDefaults,
}: AdminDrawerProps) {
  const [draft, setDraft] = useState<EventConfig>(config);
  const [activeTab, setActiveTab] = useState<DrawerTab>("evento");
  const [unlocked, setUnlocked] = useState(!config.requirePin);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmRestore, setConfirmRestore] = useState(false);

  const accent = draft.accentColor || "#FF6B00";

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === (config.adminPin || "1234")) {
      setUnlocked(true);
      setPinError("");
    } else {
      setPinError("PIN incorrecto. Verifica e intenta nuevamente.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSaveConfig(draft);
    setSaving(false);
  };

  const updateDetailField = (
    index: number,
    field: "title" | "badge" | "items",
    value: string,
  ) => {
    setDraft((prev) => {
      const nextDetails = [...prev.details];
      const current = nextDetails[index];
      if (!current) return prev;

      if (field === "items") {
        nextDetails[index] = {
          ...current,
          items: value
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean),
        };
      } else {
        nextDetails[index] = {
          ...current,
          [field]: value,
        };
      }
      return { ...prev, details: nextDetails };
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Panel de Personalización del Evento"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#222222]/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer lateral */}
      <aside className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl flex flex-col overflow-hidden animate-pop-in">
        {/* Header del Drawer */}
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-3 bg-[#F4F5F7]">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
              style={{ backgroundColor: accent }}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-[#222222]">
                Configurar Evento
              </h2>
              <p className="text-xs text-neutral-500">
                Personalización en tiempo real · Promart Naranjito
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-neutral-500 hover:bg-neutral-200/70 hover:text-[#222222] transition-colors cursor-pointer"
            aria-label="Cerrar panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Estado de bloqueo por PIN */}
        {!unlocked ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <form
              onSubmit={handleUnlock}
              className="w-full max-w-sm rounded-3xl bg-[#F4F5F7] p-6 sm:p-8 border border-neutral-200 text-center space-y-5"
            >
              <div
                className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md"
                style={{ backgroundColor: accent }}
              >
                <Lock className="w-7 h-7" />
              </div>

              <div>
                <h3 className="font-display font-bold text-lg text-[#222222]">
                  Acceso al Panel Admin
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  Ingresa el PIN de administrador para editar textos, apariencia
                  o moderar el muro.
                </p>
              </div>

              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="PIN"
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-center text-lg font-bold tracking-widest text-[#222222] focus:outline-none focus:ring-2"
                style={{ "--tw-ring-color": accent } as React.CSSProperties}
                autoFocus
              />

              {pinError && (
                <p className="text-xs font-semibold text-red-600">{pinError}</p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold text-white shadow-md cursor-pointer"
                style={{ backgroundColor: accent }}
              >
                <Unlock className="w-4 h-4" />
                <span>Desbloquear Panel</span>
              </button>

              <p className="text-[11px] text-neutral-500">

              </p>
            </form>
          </div>
        ) : (
          <>
            {/* Navegación por pestañas */}
            <div className="px-6 pt-3 pb-2 border-b border-neutral-200 flex gap-2 bg-white">
              {[
                {
                  id: "evento" as const,
                  label: "Textos y Logística",
                  icon: SlidersHorizontal,
                },
                {
                  id: "apariencia" as const,
                  label: "Apariencia y PIN",
                  icon: Palette,
                },
                {
                  id: "muro" as const,
                  label: `Muro (${messages.length})`,
                  icon: MessageSquare,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${active
                      ? "text-white shadow-xs"
                      : "text-neutral-600 hover:bg-[#F4F5F7]"
                      }`}
                    style={active ? { backgroundColor: accent } : undefined}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Contenido scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Banner estado de base de datos */}
              <div className="rounded-2xl bg-[#F4F5F7] border border-neutral-200 p-3.5 flex items-start gap-3 text-xs text-neutral-600">
                <Database className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} />
                <div>
                  <p className="font-bold text-[#222222]">
                    {backendMode === "supabase"
                      ? "Conectado en vivo a Supabase"
                      : backendMode === "local-fallback"
                        ? "Supabase detectado con error de acceso o tablas (usando localStorage)"
                        : "Modo localStorage activo (listo para Supabase)"}
                  </p>
                  <p className="mt-0.5">
                    {backendMode === "supabase"
                      ? "Los cambios se guardan en Supabase y se sincronizan en tiempo real."
                      : backendMode === "local-fallback"
                        ? `Detalle: ${supabaseError || "Faltan tablas o permisos GRANT"}. Ejecuta el script actualizado supabase/schema.sql en tu SQL Editor de Supabase y recarga la página.`
                        : "Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY en .env.local y ejecuta supabase/schema.sql para sincronizar en la nube."}
                  </p>
                </div>
              </div>

              {activeTab === "evento" && (
                <form
                  id="admin-event-form"
                  onSubmit={handleSave}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-[#222222] mb-1">
                      Título del evento
                    </label>
                    <input
                      type="text"
                      value={draft.title}
                      onChange={(e) =>
                        setDraft({ ...draft, title: e.target.value })
                      }
                      className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#222222]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#222222] mb-1">
                      Subtítulo
                    </label>
                    <textarea
                      rows={2}
                      value={draft.subtitle}
                      onChange={(e) =>
                        setDraft({ ...draft, subtitle: e.target.value })
                      }
                      className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#222222]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#222222] mb-1">
                      Mensaje de bienvenida
                    </label>
                    <textarea
                      rows={2}
                      value={draft.welcomeMessage}
                      onChange={(e) =>
                        setDraft({ ...draft, welcomeMessage: e.target.value })
                      }
                      className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#222222]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#222222] mb-1">
                      Descripción corta (tarjeta Naranjito)
                    </label>
                    <textarea
                      rows={2}
                      value={draft.description}
                      onChange={(e) =>
                        setDraft({ ...draft, description: e.target.value })
                      }
                      className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#222222]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#222222] mb-1">
                        Fecha del evento
                      </label>
                      <input
                        type="text"
                        value={draft.eventDate}
                        onChange={(e) =>
                          setDraft({ ...draft, eventDate: e.target.value })
                        }
                        className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#222222]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#222222] mb-1">
                        Hora del evento
                      </label>
                      <input
                        type="text"
                        value={draft.eventTime}
                        onChange={(e) =>
                          setDraft({ ...draft, eventTime: e.target.value })
                        }
                        className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#222222]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#222222] mb-1">
                      Lugar / Ubicación
                    </label>
                    <input
                      type="text"
                      value={draft.eventLocation}
                      onChange={(e) =>
                        setDraft({ ...draft, eventLocation: e.target.value })
                      }
                      className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#222222]"
                    />
                  </div>

                  {/* Edición rápida de tarjetas informativas */}
                  <div className="pt-2 border-t border-neutral-200 space-y-4">
                    <h3 className="font-display font-bold text-sm text-[#222222]">
                      Tarjetas de Detalles del Evento
                    </h3>
                    {draft.details.map((card, idx) => (
                      <div
                        key={card.id}
                        className="rounded-2xl bg-[#F4F5F7] p-4 space-y-2.5 border border-neutral-200"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={card.badge}
                            onChange={(e) =>
                              updateDetailField(idx, "badge", e.target.value)
                            }
                            placeholder="Etiqueta"
                            className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold"
                          />
                          <input
                            type="text"
                            value={card.title}
                            onChange={(e) =>
                              updateDetailField(idx, "title", e.target.value)
                            }
                            placeholder="Título tarjeta"
                            className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-bold"
                          />
                        </div>
                        <textarea
                          rows={3}
                          value={card.items.join("\n")}
                          onChange={(e) =>
                            updateDetailField(idx, "items", e.target.value)
                          }
                          placeholder="Un punto por línea"
                          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs leading-relaxed"
                        />
                      </div>
                    ))}
                  </div>
                </form>
              )}

              {activeTab === "apariencia" && (
                <form
                  id="admin-appearance-form"
                  onSubmit={handleSave}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                      Tono de Naranja Promart
                    </label>
                    <div className="grid grid-cols-2 gap-2.5 mb-3">
                      {ORANGE_PRESETS.map((preset) => {
                        const selected =
                          draft.accentColor.toLowerCase() ===
                          preset.hex.toLowerCase();
                        return (
                          <button
                            key={preset.hex}
                            type="button"
                            onClick={() =>
                              setDraft({ ...draft, accentColor: preset.hex })
                            }
                            className={`flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs font-semibold transition-all cursor-pointer ${selected
                              ? "border-[#222222] bg-[#F4F5F7] shadow-xs"
                              : "border-neutral-200 bg-white hover:bg-neutral-50"
                              }`}
                          >
                            <span
                              className="w-6 h-6 rounded-lg shrink-0 shadow-xs"
                              style={{ backgroundColor: preset.hex }}
                            />
                            <span className="truncate">{preset.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-neutral-200 p-3 bg-[#F4F5F7]">
                      <input
                        type="color"
                        value={draft.accentColor}
                        onChange={(e) =>
                          setDraft({ ...draft, accentColor: e.target.value })
                        }
                        className="w-10 h-10 rounded-lg border-0 bg-transparent cursor-pointer"
                        aria-label="Selector de color personalizado"
                      />
                      <div className="text-xs">
                        <p className="font-bold text-[#222222]">
                          Color personalizado
                        </p>
                        <p className="text-neutral-500 uppercase">
                          {draft.accentColor}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Toggle decoraciones de Naranjito */}
                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-neutral-200 p-4">
                    <div>
                      <p className="font-display font-bold text-sm text-[#222222]">
                        Elementos decorativos de Naranjito
                      </p>
                      <p className="text-xs text-neutral-500">
                        Muestra u oculta las ilustraciones flotantes en el
                        banner principal.
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={draft.showDecorations}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          showDecorations: !draft.showDecorations,
                        })
                      }
                      className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors cursor-pointer ${draft.showDecorations ? "" : "bg-neutral-300"
                        }`}
                      style={
                        draft.showDecorations
                          ? { backgroundColor: accent }
                          : undefined
                      }
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-1 ${draft.showDecorations
                          ? "translate-x-6"
                          : "translate-x-1"
                          }`}
                      />
                    </button>
                  </div>

                  {/* Seguridad / PIN */}
                  <div className="rounded-2xl border border-neutral-200 p-4 space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-display font-bold text-sm text-[#222222]">
                          Proteger panel con PIN
                        </p>
                        <p className="text-xs text-neutral-500">
                          Solicita un PIN al abrir &quot;Configurar Evento&quot;.
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={draft.requirePin}
                        onClick={() =>
                          setDraft({ ...draft, requirePin: !draft.requirePin })
                        }
                        className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors cursor-pointer ${draft.requirePin ? "" : "bg-neutral-300"
                          }`}
                        style={
                          draft.requirePin
                            ? { backgroundColor: accent }
                            : undefined
                        }
                      >
                        <span
                          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-1 ${draft.requirePin ? "translate-x-6" : "translate-x-1"
                            }`}
                        />
                      </button>
                    </div>

                    {draft.requirePin && (
                      <div>
                        <label className="block text-xs font-bold text-[#222222] mb-1">
                          PIN del Administrador
                        </label>
                        <input
                          type="text"
                          maxLength={12}
                          value={draft.adminPin}
                          onChange={(e) =>
                            setDraft({ ...draft, adminPin: e.target.value })
                          }
                          className="w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm font-semibold tracking-wider"
                        />
                      </div>
                    )}
                  </div>
                </form>
              )}

              {activeTab === "muro" && (
                <div className="space-y-5">
                  {/* Exportación */}
                  <div className="rounded-2xl bg-[#F4F5F7] p-4 border border-neutral-200 space-y-3">
                    <h3 className="font-display font-bold text-sm text-[#222222]">
                      Exportar mensajes del muro
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => exportMessagesAsJson(messages)}
                        disabled={messages.length === 0}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-neutral-200 px-4 py-2.5 text-xs font-bold text-[#222222] hover:bg-neutral-50 disabled:opacity-50 cursor-pointer"
                      >
                        <FileJson className="w-4 h-4" style={{ color: accent }} />
                        <span>Exportar .JSON</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => exportMessagesAsCsv(messages)}
                        disabled={messages.length === 0}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-neutral-200 px-4 py-2.5 text-xs font-bold text-[#222222] hover:bg-neutral-50 disabled:opacity-50 cursor-pointer"
                      >
                        <Download className="w-4 h-4" style={{ color: accent }} />
                        <span>Exportar .CSV</span>
                      </button>
                    </div>
                  </div>

                  {/* Moderación individual */}
                  <div className="space-y-2.5">
                    <h3 className="font-display font-bold text-sm text-[#222222]">
                      Moderar mensajes ({messages.length})
                    </h3>
                    {messages.length === 0 ? (
                      <p className="text-xs text-neutral-500 py-4 text-center rounded-2xl border border-dashed border-neutral-200">
                        El muro no tiene mensajes en este momento.
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            className="flex items-start justify-between gap-3 rounded-2xl border border-neutral-200 p-3 bg-white"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#222222] truncate">
                                {msg.authorName}{" "}
                                <span className="font-normal text-neutral-400">
                                  · {msg.tag}
                                </span>
                              </p>
                              <p className="text-xs text-neutral-600 line-clamp-2 mt-0.5">
                                {msg.content}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onDeleteMessage(msg.id)}
                              className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                              title="Eliminar mensaje"
                              aria-label={`Eliminar mensaje de ${msg.authorName}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Zona de reinicio */}
                  <div className="rounded-2xl border border-red-200 bg-red-50/50 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-red-700 font-display font-bold text-sm">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Acciones de reinicio</span>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {!confirmClear ? (
                        <button
                          type="button"
                          onClick={() => setConfirmClear(true)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Reiniciar muro (vaciar)</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              await onClearWall();
                              setConfirmClear(false);
                            }}
                            className="rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                          >
                            Confirmar vaciado
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmClear(false)}
                            className="rounded-xl bg-white border border-neutral-200 px-3 py-2 text-xs font-semibold text-neutral-600 cursor-pointer"
                          >
                            Cancelar
                          </button>
                        </div>
                      )}

                      {!confirmRestore ? (
                        <button
                          type="button"
                          onClick={() => setConfirmRestore(true)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold text-[#222222] hover:bg-neutral-50 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Restaurar valores por defecto</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              const restoredConfig = await onRestoreDefaults();
                              setDraft(restoredConfig);
                              setConfirmRestore(false);
                            }}
                            className="rounded-xl px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
                            style={{ backgroundColor: accent }}
                          >
                            Confirmar restauración
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmRestore(false)}
                            className="rounded-xl bg-white border border-neutral-200 px-3 py-2 text-xs font-semibold text-neutral-600 cursor-pointer"
                          >
                            Cancelar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer fijo con guardar cambios cuando corresponde */}
            {activeTab !== "muro" && (
              <div className="px-6 py-4 border-t border-neutral-200 bg-[#F4F5F7] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    const restoredConfig = await onRestoreDefaults();
                    setDraft(restoredConfig);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-xs font-bold text-[#222222] hover:bg-neutral-100 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restaurar por defecto</span>
                </button>

                <button
                  type="submit"
                  form={
                    activeTab === "evento"
                      ? "admin-event-form"
                      : "admin-appearance-form"
                  }
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60 cursor-pointer"
                  style={{ backgroundColor: accent }}
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? "Guardando..." : "Guardar cambios"}</span>
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
