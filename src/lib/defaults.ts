import type { EventConfig, MessageTag, WallMessage } from "@/types/naranjito";

export const MESSAGE_TAGS: {
  label: MessageTag;
  shortDesc: string;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
}[] = [
  {
    label: "¡A darle con todo!",
    shortDesc: "Energía y empuje",
    badgeBg: "bg-orange-50",
    badgeText: "text-[#E05206]",
    borderColor: "border-orange-200",
  },
  {
    label: "Orgullo Promart",
    shortDesc: "Identidad y equipo",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-800",
    borderColor: "border-amber-200",
  },
  {
    label: "Buena vibra",
    shortDesc: "Alegría y cercanía",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    borderColor: "border-emerald-200",
  },
  {
    label: "Felicitaciones",
    shortDesc: "Logros y aplausos",
    badgeBg: "bg-sky-50",
    badgeText: "text-sky-800",
    borderColor: "border-sky-200",
  },
];

export const ORANGE_PRESETS: { name: string; hex: string; secondary: string }[] = [
  { name: "Naranja Promart", hex: "#FF6B00", secondary: "#F26522" },
  { name: "Naranjito Clásico", hex: "#F26522", secondary: "#D94E0F" },
  { name: "Mandarina Viva", hex: "#FF7E1D", secondary: "#E85D04" },
  { name: "Cítrico Intenso", hex: "#E65100", secondary: "#FF6B00" },
];

export const DEFAULT_EVENT_CONFIG: EventConfig = {
  title: "¡Vive la Experiencia Naranjito Promart!",
  subtitle:
    "Un espacio para conectar, inspirar y celebrar el orgullo de construir juntos mejores hogares.",
  welcomeMessage:
    "¡Hola equipo! Deja tu mensaje de buena vibra, reconocimiento o entusiasmo y forma parte de nuestro muro interactivo en vivo.",
  description:
    "Celebramos el espíritu colaborador, la cercanía y la energía naranja que nos mueve cada día en Promart Homecenter.",
  eventDate: "Viernes 18 de Diciembre, 2026",
  eventTime: "4:00 PM - 7:30 PM",
  eventLocation: "Auditorio Central Promart & Transmisión en Vivo",
  accentColor: "#FF6B00",
  showDecorations: true,
  requirePin: true,
  adminPin: "1234",
  details: [
    {
      id: "agenda",
      badge: "Cronograma",
      title: "Agenda del Evento",
      items: [
        "4:00 PM · Bienvenida con Naranjito y coffee break",
        "4:30 PM · Palabras de apertura y visión 2027",
        "5:15 PM · Dinámica colaborativa y lectura del muro",
        "6:30 PM · Sorteos, reconocimientos y cierre festivo",
      ],
    },
    {
      id: "dinamica",
      badge: "Participación",
      title: "Dinámica Naranjito",
      items: [
        "Escribe un mensaje con tu nombre o como Naranjito Anónimo",
        "Elige una etiqueta de energía Promart para destacar tu tarjeta",
        "Aplaude los mensajes de tus compañeros en el muro en vivo",
        "¡Los mensajes más aplaudidos brillan en la pantalla principal!",
      ],
    },
    {
      id: "sorpresas",
      badge: "Ubicación & Premios",
      title: "Lugar y Sorpresas",
      items: [
        "Presencial en Auditorio Central + conexión remota para tiendas",
        "Kit oficial Naranjito para los primeros asistentes",
        "Premios sorpresa y vales especiales durante la jornada",
        "Dress code: ¡Un toque naranja para encender el espíritu!",
      ],
    },
  ],
};

export const DEFAULT_WALL_MESSAGES: WallMessage[] = [
  {
    id: "seed-1",
    content:
      "¡Qué alegría compartir otro año construyendo historias increíbles junto a toda la familia Promart! Vamos con toda la energía naranja.",
    isAnonymous: false,
    authorName: "Camila Mendoza",
    authorRole: "Experiencia del Cliente · Tienda Angamos",
    tag: "Orgullo Promart",
    likes: 14,
    createdAt: "2026-12-13T15:10:00.000Z",
  },
  {
    id: "seed-2",
    content:
      "Gracias al equipo de logística y piso de ventas por siempre dar la milla extra con una sonrisa. ¡Se siente increíble trabajar con ustedes!",
    isAnonymous: true,
    authorName: "Naranjito Anónimo",
    authorRole: "",
    tag: "¡A darle con todo!",
    likes: 11,
    createdAt: "2026-12-13T15:35:00.000Z",
  },
  {
    id: "seed-3",
    content:
      "Felicitaciones a cada tienda que superó sus metas este trimestre. ¡Sigamos inspirando hogares felices en todo el país!",
    isAnonymous: false,
    authorName: "Rodrigo Paredes",
    authorRole: "Operaciones & Proyectos",
    tag: "Felicitaciones",
    likes: 19,
    createdAt: "2026-12-13T16:00:00.000Z",
  },
  {
    id: "seed-4",
    content:
      "Hoy me tocó recibir un consejo buenazo de un compañero que me salvó el turno. ¡La buena vibra de este equipo no tiene precio!",
    isAnonymous: true,
    authorName: "Naranjito Anónimo",
    authorRole: "",
    tag: "Buena vibra",
    likes: 8,
    createdAt: "2026-12-13T16:20:00.000Z",
  },
  {
    id: "seed-5",
    content:
      "¡Listos desde temprano con nuestro polo naranja! Un abrazo enorme para toda la gente de cajas, asesoría y despacho.",
    isAnonymous: false,
    authorName: "Valeria Quispe",
    authorRole: "Talento & Cultura",
    tag: "Buena vibra",
    likes: 16,
    createdAt: "2026-12-13T16:45:00.000Z",
  },
  {
    id: "seed-6",
    content:
      "Que nunca nos falten las ganas de aprender, mejorar y celebrar cada logro grande o pequeño. ¡Vamos equipo Naranjito!",
    isAnonymous: false,
    authorName: "Diego Salazar",
    authorRole: "Innovación Digital",
    tag: "¡A darle con todo!",
    likes: 9,
    createdAt: "2026-12-13T17:00:00.000Z",
  },
];
