"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowUp, Settings } from "lucide-react";
import { AdminDrawer } from "@/components/AdminDrawer";
import { EventDetailsSection } from "@/components/EventDetailsSection";
import { HeroSection } from "@/components/HeroSection";
import { MessageForm } from "@/components/MessageForm";
import { MessageWall } from "@/components/MessageWall";
import { PromartOrangeSliceIcon } from "@/components/NaranjitoArtwork";
import { ToastContainer } from "@/components/ToastContainer";
import {
  DEFAULT_EVENT_CONFIG,
  DEFAULT_WALL_MESSAGES,
} from "@/lib/defaults";
import {
  clearWallMessages,
  createWallMessage,
  deleteWallMessage,
  fetchRemoteSnapshot,
  loadInitialData,
  mapRowToMessage,
  readLikedIds,
  restoreDefaultSystem,
  saveEventConfig,
  toggleLikeMessage,
  writeLikedIds,
  writeLocalConfig,
  writeLocalMessages,
} from "@/lib/storage";
import { getSupabaseClient } from "@/lib/supabase";
import type {
  EventConfig,
  MessageTag,
  StorageBackendMode,
  ToastItem,
  WallMessage,
} from "@/types/naranjito";

export default function NaranjitoEventPage() {
  const [config, setConfig] = useState<EventConfig>(DEFAULT_EVENT_CONFIG);
  const [messages, setMessages] = useState<WallMessage[]>(DEFAULT_WALL_MESSAGES);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [backendMode, setBackendMode] = useState<StorageBackendMode>("local");
  const [supabaseError, setSupabaseError] = useState<string | undefined>();
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const pushToast = useCallback(
    (message: string, type: ToastItem["type"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3800);
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Carga inicial desde Supabase o localStorage
  useEffect(() => {
    let active = true;

    const init = async () => {
      setLikedIds(readLikedIds());
      const result = await loadInitialData();
      if (!active) return;

      setConfig(result.config);
      setMessages(result.messages);
      setBackendMode(result.mode);
      setSupabaseError(result.errorMessage);
      setIsHydrated(true);
    };

    void init();

    return () => {
      active = false;
    };
  }, []);

  // Aplicar color de acento en variable CSS global
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--brand-primary",
      config.accentColor || "#FF6B00",
    );
  }, [config.accentColor]);

  // Suscripción en tiempo real con Supabase Realtime (si está conectado)
  useEffect(() => {
    if (backendMode !== "supabase") return;
    const client = getSupabaseClient();
    if (!client) return;

    const channel = client
      .channel("naranjito-live-wall")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "wall_messages" },
        (payload) => {
          const incoming = mapRowToMessage(
            payload.new as Parameters<typeof mapRowToMessage>[0],
          );
          setMessages((prev) => {
            if (prev.some((m) => m.id === incoming.id)) return prev;
            const next = [incoming, ...prev];
            writeLocalMessages(next);
            return next;
          });
        },
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "wall_messages" },
        (payload) => {
          const updated = mapRowToMessage(
            payload.new as Parameters<typeof mapRowToMessage>[0],
          );
          setMessages((prev) => {
            const next = prev.map((m) => (m.id === updated.id ? updated : m));
            writeLocalMessages(next);
            return next;
          });
        },
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "wall_messages" },
        (payload) => {
          const deletedId = (payload.old as { id?: string })?.id;
          if (!deletedId) return;
          setMessages((prev) => {
            const next = prev.filter((m) => m.id !== deletedId);
            writeLocalMessages(next);
            return next;
          });
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "event_config" },
        (payload) => {
          const row = payload.new as {
            title?: string;
            subtitle?: string;
            welcome_message?: string;
            description?: string;
            event_date?: string;
            event_time?: string;
            event_location?: string;
            accent_color?: string;
            show_decorations?: boolean;
            require_pin?: boolean;
            admin_pin?: string;
            details?: EventConfig["details"];
          };
          if (!row || !row.title) return;
          setConfig((prev) => {
            const next: EventConfig = {
              ...prev,
              title: row.title ?? prev.title,
              subtitle: row.subtitle ?? prev.subtitle,
              welcomeMessage: row.welcome_message ?? prev.welcomeMessage,
              description: row.description ?? prev.description,
              eventDate: row.event_date ?? prev.eventDate,
              eventTime: row.event_time ?? prev.eventTime,
              eventLocation: row.event_location ?? prev.eventLocation,
              accentColor: row.accent_color ?? prev.accentColor,
              showDecorations:
                typeof row.show_decorations === "boolean"
                  ? row.show_decorations
                  : prev.showDecorations,
              requirePin:
                typeof row.require_pin === "boolean"
                  ? row.require_pin
                  : prev.requirePin,
              adminPin: row.admin_pin ?? prev.adminPin,
              details:
                Array.isArray(row.details) && row.details.length > 0
                  ? row.details
                  : prev.details,
            };
            writeLocalConfig(next);
            return next;
          });
        },
      )
      .subscribe();

    const syncFromRemote = async () => {
      const snapshot = await fetchRemoteSnapshot();
      if (snapshot.config) {
        setConfig(snapshot.config);
      }
      if (snapshot.messages) {
        setMessages(snapshot.messages);
      }
    };

    const pollInterval = setInterval(() => {
      if (document.visibilityState === "visible") {
        void syncFromRemote();
      }
    }, 6000);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        void syncFromRemote();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearInterval(pollInterval);
      document.removeEventListener("visibilitychange", handleVisibility);
      void client.removeChannel(channel);
    };
  }, [backendMode]);

  const handleCreateMessage = async (payload: {
    content: string;
    isAnonymous: boolean;
    authorName: string;
    authorRole: string;
    tag: MessageTag;
  }): Promise<boolean> => {
    const { message, syncedToSupabase } = await createWallMessage(
      payload,
      backendMode,
    );

    setMessages((prev) => {
      if (prev.some((m) => m.id === message.id)) return prev;
      return [message, ...prev];
    });

    pushToast(
      syncedToSupabase
        ? "¡Mensaje publicado en el muro en vivo!"
        : "¡Mensaje publicado y guardado en este navegador!",
      "success",
    );

    const wallEl = document.getElementById("muro");
    if (wallEl) {
      wallEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return true;
  };

  const handleToggleLike = async (id: string) => {
    const target = messages.find((m) => m.id === id);
    if (!target) return;

    const alreadyLiked = likedIds.includes(id);
    const delta: 1 | -1 = alreadyLiked ? -1 : 1;

    const nextLikedIds = alreadyLiked
      ? likedIds.filter((item) => item !== id)
      : [...likedIds, id];

    setLikedIds(nextLikedIds);
    writeLikedIds(nextLikedIds);

    // Optimistic UI update
    const optimisticLikes = Math.max(0, target.likes + delta);
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, likes: optimisticLikes } : m)),
    );

    const confirmedLikes = await toggleLikeMessage(
      id,
      delta,
      target.likes,
      backendMode,
    );

    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, likes: confirmedLikes } : m)),
    );
  };

  const handleSaveConfig = async (nextConfig: EventConfig) => {
    setConfig(nextConfig);
    const { ok, syncedToSupabase } = await saveEventConfig(
      nextConfig,
      backendMode,
    );
    if (syncedToSupabase) {
      pushToast(
        "Configuración guardada en Supabase para todos los visitantes.",
        "success",
      );
    } else if (ok) {
      pushToast(
        "Guardado solo en este navegador (Modo Local). Configura Supabase en Cloudflare para sincronizar con todos.",
        "info",
      );
    } else {
      pushToast(
        "No se pudo guardar en Supabase; guardado solo localmente.",
        "error",
      );
    }
  };

  const handleDeleteMessage = async (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    await deleteWallMessage(id, backendMode);
    pushToast("Mensaje eliminado del muro.", "info");
  };

  const handleClearWall = async () => {
    setMessages([]);
    setLikedIds([]);
    await clearWallMessages(backendMode);
    pushToast("El muro ha sido vaciado por completo.", "info");
  };

  const handleRestoreDefaults = async (): Promise<EventConfig> => {
    const restored = await restoreDefaultSystem(backendMode);
    setConfig(restored.config);
    setMessages(restored.messages);
    setLikedIds([]);
    pushToast("Valores y mensajes por defecto restaurados.", "success");
    return restored.config;
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-white transition-opacity duration-200 ${isHydrated ? "opacity-100" : "opacity-95"
        }`}
    >
      <HeroSection
        config={config}
        backendMode={backendMode}
        totalMessages={messages.length}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main className="flex-1">


        <MessageForm
          accentColor={config.accentColor}
          onSubmitMessage={handleCreateMessage}
        />

        <MessageWall
          messages={messages}
          likedIds={likedIds}
          accentColor={config.accentColor}
          onToggleLike={handleToggleLike}
        />
      </main>

      {/* Footer limpio */}
      <footer className="bg-[#222222] text-white py-8 border-t border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <PromartOrangeSliceIcon
              className="w-6 h-6"
              accentColor={config.accentColor}
            />
            <div className="text-xs sm:text-sm">
              <span className="font-display font-bold">
                Promart Homecenter · Experiencia Naranjito
              </span>
              <span className="text-neutral-400 ml-2">
                Construyendo juntos mejores hogares
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Configurar Evento</span>
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Subir</span>
            </button>
          </div>
        </div>
      </footer>

      {isAdminOpen && (
        <AdminDrawer
          config={config}
          messages={messages}
          backendMode={backendMode}
          supabaseError={supabaseError}
          onClose={() => setIsAdminOpen(false)}
          onSaveConfig={handleSaveConfig}
          onDeleteMessage={handleDeleteMessage}
          onClearWall={handleClearWall}
          onRestoreDefaults={handleRestoreDefaults}
        />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
