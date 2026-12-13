export type MessageTag =
  | "¡A darle con todo!"
  | "Orgullo Promart"
  | "Buena vibra"
  | "Felicitaciones";

export interface EventDetailCard {
  id: string;
  badge: string;
  title: string;
  items: string[];
}

export interface EventConfig {
  title: string;
  subtitle: string;
  welcomeMessage: string;
  description: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  accentColor: string;
  showDecorations: boolean;
  requirePin: boolean;
  adminPin: string;
  details: EventDetailCard[];
}

export interface WallMessage {
  id: string;
  content: string;
  isAnonymous: boolean;
  authorName: string;
  authorRole: string;
  tag: MessageTag;
  likes: number;
  createdAt: string;
}

export type WallFilter = "all" | "named" | "anonymous";

export type StorageBackendMode = "supabase" | "local-fallback" | "local";

export interface ToastItem {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}
