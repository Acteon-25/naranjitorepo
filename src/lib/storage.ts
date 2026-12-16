import {
  DEFAULT_EVENT_CONFIG,
  DEFAULT_WALL_MESSAGES,
} from "@/lib/defaults";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import type {
  EventConfig,
  EventDetailCard,
  MessageTag,
  StorageBackendMode,
  WallMessage,
} from "@/types/naranjito";

const STORAGE_KEYS = {
  config: "naranjito_promart_event_config_v1",
  messages: "naranjito_promart_wall_messages_v1",
  likedIds: "naranjito_promart_liked_ids_v1",
} as const;

interface SupabaseConfigRow {
  id: string;
  title: string;
  subtitle: string;
  welcome_message: string;
  description: string;
  event_date: string;
  event_time: string;
  event_location: string;
  accent_color: string;
  show_decorations: boolean;
  require_pin: boolean;
  admin_pin: string;
  details: EventDetailCard[];
  updated_at?: string;
}

interface SupabaseMessageRow {
  id: string;
  content: string;
  is_anonymous: boolean;
  author_name: string;
  author_role: string | null;
  tag: string;
  likes: number;
  created_at: string;
}

const VALID_TAGS: MessageTag[] = [
  "¡A darle con todo!",
  "Orgullo Promart",
  "Buena vibra",
  "Felicitaciones",
];

function normalizeTag(tag: string): MessageTag {
  return VALID_TAGS.includes(tag as MessageTag)
    ? (tag as MessageTag)
    : "Buena vibra";
}

function mapRowToConfig(row: SupabaseConfigRow): EventConfig {
  return {
    title: row.title || DEFAULT_EVENT_CONFIG.title,
    subtitle: row.subtitle || DEFAULT_EVENT_CONFIG.subtitle,
    welcomeMessage: row.welcome_message || DEFAULT_EVENT_CONFIG.welcomeMessage,
    description: row.description || DEFAULT_EVENT_CONFIG.description,
    eventDate: row.event_date || DEFAULT_EVENT_CONFIG.eventDate,
    eventTime: row.event_time || DEFAULT_EVENT_CONFIG.eventTime,
    eventLocation: row.event_location || DEFAULT_EVENT_CONFIG.eventLocation,
    accentColor: row.accent_color || DEFAULT_EVENT_CONFIG.accentColor,
    showDecorations:
      typeof row.show_decorations === "boolean"
        ? row.show_decorations
        : DEFAULT_EVENT_CONFIG.showDecorations,
    requirePin:
      typeof row.require_pin === "boolean"
        ? row.require_pin
        : DEFAULT_EVENT_CONFIG.requirePin,
    adminPin: row.admin_pin || DEFAULT_EVENT_CONFIG.adminPin,
    details:
      Array.isArray(row.details) && row.details.length > 0
        ? row.details
        : DEFAULT_EVENT_CONFIG.details,
  };
}

function mapConfigToRow(config: EventConfig): SupabaseConfigRow {
  return {
    id: "default",
    title: config.title,
    subtitle: config.subtitle,
    welcome_message: config.welcomeMessage,
    description: config.description,
    event_date: config.eventDate,
    event_time: config.eventTime,
    event_location: config.eventLocation,
    accent_color: config.accentColor,
    show_decorations: config.showDecorations,
    require_pin: config.requirePin,
    admin_pin: config.adminPin,
    details: config.details,
    updated_at: new Date().toISOString(),
  };
}

export function mapRowToMessage(row: SupabaseMessageRow): WallMessage {
  return {
    id: row.id,
    content: row.content,
    isAnonymous: row.is_anonymous,
    authorName: row.author_name,
    authorRole: row.author_role ?? "",
    tag: normalizeTag(row.tag),
    likes: row.likes ?? 0,
    createdAt: row.created_at,
  };
}

export function readLocalConfig(): EventConfig {
  if (typeof window === "undefined") return DEFAULT_EVENT_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.config);
    if (!raw) {
      window.localStorage.setItem(
        STORAGE_KEYS.config,
        JSON.stringify(DEFAULT_EVENT_CONFIG),
      );
      return DEFAULT_EVENT_CONFIG;
    }
    const parsed = JSON.parse(raw) as Partial<EventConfig>;
    return {
      ...DEFAULT_EVENT_CONFIG,
      ...parsed,
      details:
        Array.isArray(parsed.details) && parsed.details.length > 0
          ? parsed.details
          : DEFAULT_EVENT_CONFIG.details,
    };
  } catch {
    return DEFAULT_EVENT_CONFIG;
  }
}

export function writeLocalConfig(config: EventConfig): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function readLocalMessages(): WallMessage[] {
  if (typeof window === "undefined") return DEFAULT_WALL_MESSAGES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.messages);
    if (!raw) {
      window.localStorage.setItem(
        STORAGE_KEYS.messages,
        JSON.stringify(DEFAULT_WALL_MESSAGES),
      );
      return DEFAULT_WALL_MESSAGES;
    }
    const parsed = JSON.parse(raw) as WallMessage[];
    return Array.isArray(parsed) ? parsed : DEFAULT_WALL_MESSAGES;
  } catch {
    return DEFAULT_WALL_MESSAGES;
  }
}

export function writeLocalMessages(messages: WallMessage[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages));
  } catch {
    // Ignore storage quota errors
  }
}

export function readLikedIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.likedIds);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeLikedIds(ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.likedIds, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export async function loadInitialData(): Promise<{
  config: EventConfig;
  messages: WallMessage[];
  mode: StorageBackendMode;
  errorMessage?: string;
}> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    return {
      config: readLocalConfig(),
      messages: readLocalMessages(),
      mode: "local",
    };
  }

  try {
    const [configResult, messagesResult] = await Promise.all([
      client
        .from("event_config")
        .select("*")
        .eq("id", "default")
        .maybeSingle<SupabaseConfigRow>(),
      client
        .from("wall_messages")
        .select("*")
        .order("created_at", { ascending: false })
        .returns<SupabaseMessageRow[]>(),
    ]);

    if (configResult.error || messagesResult.error) {
      const err = configResult.error ?? messagesResult.error;
      return {
        config: readLocalConfig(),
        messages: readLocalMessages(),
        mode: "local-fallback",
        errorMessage: err?.message,
      };
    }

    const config = configResult.data
      ? mapRowToConfig(configResult.data)
      : DEFAULT_EVENT_CONFIG;

    const messages = Array.isArray(messagesResult.data)
      ? messagesResult.data.map(mapRowToMessage)
      : [];

    writeLocalConfig(config);
    writeLocalMessages(messages);

    return {
      config,
      messages,
      mode: "supabase",
    };
  } catch {
    return {
      config: readLocalConfig(),
      messages: readLocalMessages(),
      mode: "local-fallback",
    };
  }
}

export async function saveEventConfig(
  config: EventConfig,
  mode: StorageBackendMode,
): Promise<{ ok: boolean; syncedToSupabase: boolean }> {
  writeLocalConfig(config);

  const client = getSupabaseClient();
  if (!client || mode !== "supabase") {
    return { ok: true, syncedToSupabase: false };
  }

  const { error } = await client
    .from("event_config")
    .upsert(mapConfigToRow(config), { onConflict: "id" });

  return { ok: !error, syncedToSupabase: !error };
}

export async function fetchRemoteSnapshot(): Promise<{
  config: EventConfig | null;
  messages: WallMessage[] | null;
}> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    return { config: null, messages: null };
  }

  try {
    const [configResult, messagesResult] = await Promise.all([
      client
        .from("event_config")
        .select("*")
        .eq("id", "default")
        .maybeSingle<SupabaseConfigRow>(),
      client
        .from("wall_messages")
        .select("*")
        .order("created_at", { ascending: false })
        .returns<SupabaseMessageRow[]>(),
    ]);

    const config =
      !configResult.error && configResult.data
        ? mapRowToConfig(configResult.data)
        : null;
    const messages =
      !messagesResult.error && Array.isArray(messagesResult.data)
        ? messagesResult.data.map(mapRowToMessage)
        : null;

    if (config) writeLocalConfig(config);
    if (messages) writeLocalMessages(messages);

    return { config, messages };
  } catch {
    return { config: null, messages: null };
  }
}

export async function createWallMessage(
  input: {
    content: string;
    isAnonymous: boolean;
    authorName: string;
    authorRole: string;
    tag: MessageTag;
  },
  mode: StorageBackendMode,
): Promise<{ message: WallMessage; syncedToSupabase: boolean }> {
  const cleanName = input.isAnonymous
    ? "Naranjito Anónimo"
    : input.authorName.trim();
  const cleanRole = input.isAnonymous ? "" : input.authorRole.trim();

  const client = getSupabaseClient();
  if (client && mode === "supabase") {
    const { data, error } = await client
      .from("wall_messages")
      .insert({
        content: input.content.trim(),
        is_anonymous: input.isAnonymous,
        author_name: cleanName,
        author_role: cleanRole,
        tag: input.tag,
        likes: 0,
      })
      .select("*")
      .single<SupabaseMessageRow>();

    if (!error && data) {
      const mapped = mapRowToMessage(data);
      const current = readLocalMessages();
      writeLocalMessages([mapped, ...current.filter((m) => m.id !== mapped.id)]);
      return { message: mapped, syncedToSupabase: true };
    }
  }

  const fallbackMessage: WallMessage = {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    content: input.content.trim(),
    isAnonymous: input.isAnonymous,
    authorName: cleanName,
    authorRole: cleanRole,
    tag: input.tag,
    likes: 0,
    createdAt: new Date().toISOString(),
  };

  const current = readLocalMessages();
  writeLocalMessages([fallbackMessage, ...current]);
  return { message: fallbackMessage, syncedToSupabase: false };
}

export async function toggleLikeMessage(
  id: string,
  delta: 1 | -1,
  currentLikes: number,
  mode: StorageBackendMode,
): Promise<number> {
  const nextLikes = Math.max(0, currentLikes + delta);
  const current = readLocalMessages();
  writeLocalMessages(
    current.map((msg) => (msg.id === id ? { ...msg, likes: nextLikes } : msg)),
  );

  const client = getSupabaseClient();
  if (client && mode === "supabase") {
    const { data, error } = await client.rpc("increment_message_like", {
      message_id: id,
      delta,
    });
    if (!error && typeof data === "number") {
      return data;
    }
    const { data: updated } = await client
      .from("wall_messages")
      .update({ likes: nextLikes })
      .eq("id", id)
      .select("likes")
      .single<{ likes: number }>();
    if (updated && typeof updated.likes === "number") {
      return updated.likes;
    }
  }

  return nextLikes;
}

export async function deleteWallMessage(
  id: string,
  mode: StorageBackendMode,
): Promise<boolean> {
  const current = readLocalMessages();
  writeLocalMessages(current.filter((msg) => msg.id !== id));

  const client = getSupabaseClient();
  if (!client || mode !== "supabase") {
    return true;
  }

  const { error } = await client.from("wall_messages").delete().eq("id", id);
  return !error;
}

export async function clearWallMessages(
  mode: StorageBackendMode,
): Promise<boolean> {
  writeLocalMessages([]);
  writeLikedIds([]);

  const client = getSupabaseClient();
  if (!client || mode !== "supabase") {
    return true;
  }

  const { error } = await client
    .from("wall_messages")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");

  return !error;
}

export async function restoreDefaultSystem(mode: StorageBackendMode): Promise<{
  config: EventConfig;
  messages: WallMessage[];
}> {
  writeLocalConfig(DEFAULT_EVENT_CONFIG);
  writeLocalMessages(DEFAULT_WALL_MESSAGES);
  writeLikedIds([]);

  const client = getSupabaseClient();
  if (!client || mode !== "supabase") {
    return {
      config: DEFAULT_EVENT_CONFIG,
      messages: DEFAULT_WALL_MESSAGES,
    };
  }

  await client
    .from("event_config")
    .upsert(mapConfigToRow(DEFAULT_EVENT_CONFIG), { onConflict: "id" });

  await client
    .from("wall_messages")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");

  const seedPayload = DEFAULT_WALL_MESSAGES.map((msg) => ({
    content: msg.content,
    is_anonymous: msg.isAnonymous,
    author_name: msg.authorName,
    author_role: msg.authorRole,
    tag: msg.tag,
    likes: msg.likes,
  }));

  const { data } = await client
    .from("wall_messages")
    .insert(seedPayload)
    .select("*")
    .order("created_at", { ascending: false })
    .returns<SupabaseMessageRow[]>();

  const restoredMessages =
    data && data.length > 0
      ? data.map(mapRowToMessage)
      : DEFAULT_WALL_MESSAGES;

  writeLocalMessages(restoredMessages);
  return {
    config: DEFAULT_EVENT_CONFIG,
    messages: restoredMessages,
  };
}

export function exportMessagesAsJson(messages: WallMessage[]): void {
  const json = JSON.stringify(messages, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  triggerDownload(
    blob,
    `naranjito-promart-mensajes-${new Date().toISOString().slice(0, 10)}.json`,
  );
}

export function exportMessagesAsCsv(messages: WallMessage[]): void {
  const headers = [
    "ID",
    "Autor",
    "Tipo",
    "Area_Cargo",
    "Etiqueta",
    "Mensaje",
    "Aplausos",
    "Fecha_Creacion",
  ];

  const escapeCsv = (value: string | number) => {
    const str = String(value ?? "").replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = messages.map((msg) =>
    [
      escapeCsv(msg.id),
      escapeCsv(msg.authorName),
      escapeCsv(msg.isAnonymous ? "Anónimo" : "Con nombre"),
      escapeCsv(msg.authorRole || "-"),
      escapeCsv(msg.tag),
      escapeCsv(msg.content),
      escapeCsv(msg.likes),
      escapeCsv(msg.createdAt),
    ].join(","),
  );

  const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
  triggerDownload(
    blob,
    `naranjito-promart-mensajes-${new Date().toISOString().slice(0, 10)}.csv`,
  );
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
