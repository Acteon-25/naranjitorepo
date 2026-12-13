# Naranjito Promart · Muro Interactivo del Evento

Aplicación web de una sola página (**Single Page Application**) construida con **Next.js (App Router)**, **Tailwind CSS** y conexión opcional en vivo a **Supabase** (con respaldo automático en `localStorage`).

## Características principales

- **Identidad Promart x Naranjito**: Colores corporativos (`#FF6B00`, `#F26522`, `#FFFFFF`, `#F4F5F7`, `#222222`), tipografías `Poppins` y `Montserrat`, e ilustraciones SVG personalizadas de Naranjito.
- **Vista vertical única**:
  1. **Hero Section**: Título, subtítulo, mensaje de bienvenida, fecha/hora/lugar, botón de scroll suave ("Dejar un mensaje") y botón superior derecho ("Configurar Evento").
  2. **Detalles del Evento**: Tarjetas dinámicas de Agenda, Dinámica y Ubicación/Sorpresas.
  3. **Formulario de Participación**: Contador de caracteres (280), selector claro entre **Publicar con mi nombre** (Nombre + Área/Cargo opcional) o **Publicar como Anónimo** (*Naranjito Anónimo*), y selector de etiquetas de reacción.
  4. **Muro Interactivo en Vivo**: Cuadrícula tipo Masonry responsiva, mensajes de ejemplo precargados, botón interactivo de aplauso/me gusta y filtros rápidos (*Todos*, *Con nombre*, *Anónimos*).
- **Panel de Personalización (Admin Drawer)**:
  - Protegido opcionalmente con PIN (por defecto `1234`, configurable o desactivable).
  - Edición en tiempo real de textos, logística, tarjetas, tono naranja y elementos decorativos.
  - Moderación de mensajes individuales, exportación a `.json` y `.csv`, reinicio de muro y restauración de valores por defecto.

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Conectar con Supabase (opcional)

Sin variables de entorno, la aplicación funciona automáticamente usando `localStorage`. Para habilitar la base de datos y sincronización en tiempo real entre asistentes:

1. Crea un proyecto en [Supabase](https://supabase.com/).
2. Abre el **SQL Editor** de Supabase y ejecuta el contenido completo de `supabase/schema.sql`.
3. Copia `.env.local.example` a `.env.local` y completa tus claves:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
# (o usando la clave legacy: NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...)
```

4. Reinicia `npm run dev` y el indicador superior mostrará **En vivo · Supabase**.
