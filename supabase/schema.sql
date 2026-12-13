
-- ============================================================================
-- Esquema SQL para Evento "Naranjito - Promart Homecenter" en Supabase
-- Ejecuta este script completo en el SQL Editor de tu proyecto Supabase.
--cNTRA SUPA Zv89bELnrixGP8qX
-- ============================================================================

-- 1. Extensiones necesarias
create extension if not exists pgcrypto;

-- 2. Tabla de configuración del evento (registro único 'default')
create table if not exists public.event_config (
  id text primary key default 'default',
  title text not null,
  subtitle text not null,
  welcome_message text not null,
  description text not null,
  event_date text not null,
  event_time text not null,
  event_location text not null,
  accent_color text not null default '#FF6B00',
  show_decorations boolean not null default true,
  require_pin boolean not null default true,
  admin_pin text not null default '1234',
  details jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Tabla de mensajes del Muro en Vivo
create table if not exists public.wall_messages (
  id uuid primary key default gen_random_uuid(),
  content text not null check (char_length(content) between 1 and 280),
  is_anonymous boolean not null default false,
  author_name text not null,
  author_role text default '',
  tag text not null,
  likes integer not null default 0 check (likes >= 0),
  created_at timestamptz not null default now()
);

-- Índices para consultas rápidas por fecha y filtro anónimo/nombrado
create index if not exists idx_wall_messages_created_at
  on public.wall_messages (created_at desc);

create index if not exists idx_wall_messages_is_anonymous
  on public.wall_messages (is_anonymous);

-- 4. Función atómica para incrementar/decrementar likes sin condiciones de carrera
create or replace function public.increment_message_like(
  message_id uuid,
  delta integer default 1
)
returns integer
language plpgsql
security definer
as $$
declare
  new_likes integer;
begin
  update public.wall_messages
  set likes = greatest(0, likes + delta)
  where id = message_id
  returning likes into new_likes;

  return coalesce(new_likes, 0);
end;
$$;

-- 5. Permisos SQL para roles públicos de Supabase (anon / authenticated) + RLS
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.event_config to anon, authenticated;
grant select, insert, update, delete on table public.wall_messages to anon, authenticated;
grant execute on function public.increment_message_like(uuid, integer) to anon, authenticated;

alter table public.event_config enable row level security;
alter table public.wall_messages enable row level security;

-- Políticas abiertas para evento interno/público con anon key
-- (Si deseas restringir edición admin a usuarios autenticados, ajusta estas políticas)
drop policy if exists "Lectura publica de configuracion" on public.event_config;
create policy "Lectura publica de configuracion"
  on public.event_config for select
  using (true);

drop policy if exists "Actualizacion publica de configuracion" on public.event_config;
create policy "Actualizacion publica de configuracion"
  on public.event_config for all
  using (true)
  with check (true);

drop policy if exists "Lectura publica de mensajes" on public.wall_messages;
create policy "Lectura publica de mensajes"
  on public.wall_messages for select
  using (true);

drop policy if exists "Insercion publica de mensajes" on public.wall_messages;
create policy "Insercion publica de mensajes"
  on public.wall_messages for insert
  with check (true);

drop policy if exists "Actualizacion publica de mensajes" on public.wall_messages;
create policy "Actualizacion publica de mensajes"
  on public.wall_messages for update
  using (true)
  with check (true);

drop policy if exists "Eliminacion publica de mensajes" on public.wall_messages;
create policy "Eliminacion publica de mensajes"
  on public.wall_messages for delete
  using (true);

-- 6. Habilitar Realtime para actualizaciones en vivo en el muro y configuración
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'wall_messages'
  ) then
    alter publication supabase_realtime add table public.wall_messages;
  end if;

  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'event_config'
  ) then
    alter publication supabase_realtime add table public.event_config;
  end if;
end $$;

-- 7. Datos iniciales por defecto
insert into public.event_config (
  id,
  title,
  subtitle,
  welcome_message,
  description,
  event_date,
  event_time,
  event_location,
  accent_color,
  show_decorations,
  require_pin,
  admin_pin,
  details
) values (
  'default',
  '¡Vive la Experiencia Naranjito Promart!',
  'Un espacio para conectar, inspirar y celebrar el orgullo de construir juntos mejores hogares.',
  '¡Hola equipo! Deja tu mensaje de buena vibra, reconocimiento o entusiasmo y forma parte de nuestro muro interactivo en vivo.',
  'Celebramos el espíritu colaborador, la cercanía y la energía naranja que nos mueve cada día en Promart Homecenter.',
  'Viernes 18 de Diciembre, 2026',
  '4:00 PM - 7:30 PM',
  'Auditorio Central Promart & Transmisión en Vivo',
  '#FF6B00',
  true,
  true,
  '1234',
  '[
    {
      "id": "agenda",
      "badge": "Cronograma",
      "title": "Agenda del Evento",
      "items": [
        "4:00 PM · Bienvenida con Naranjito y coffee break",
        "4:30 PM · Palabras de apertura y visión 2027",
        "5:15 PM · Dinámica colaborativa y lectura del muro",
        "6:30 PM · Sorteos, reconocimientos y cierre festivo"
      ]
    },
    {
      "id": "dinamica",
      "badge": "Participación",
      "title": "Dinámica Naranjito",
      "items": [
        "Escribe un mensaje inspirador con tu nombre o como Naranjito Anónimo",
        "Elige una etiqueta de energía Promart para destacar tu tarjeta",
        "Aplaude los mensajes de tus compañeros en el muro en vivo",
        "¡Los mensajes con más aplausos entran al spotlight del evento!"
      ]
    },
    {
      "id": "sorpresas",
      "badge": "Detalles & Premios",
      "title": "Ubicación y Sorpresas",
      "items": [
        "Presencial en Auditorio Central + conexión remota para tiendas",
        "Kit oficial Naranjito para los primeros asistentes",
        "Premios sorpresa y vales especiales durante la jornada",
        "Dress code: ¡Un toque naranja para encender el espíritu!"
      ]
    }
  ]'::jsonb
)
on conflict (id) do nothing;

-- Mensajes iniciales de ejemplo (solo se insertan si la tabla está vacía)
insert into public.wall_messages (content, is_anonymous, author_name, author_role, tag, likes)
select * from (
  values
    (
      '¡Qué alegría compartir otro año construyendo historias increíbles junto a toda la familia Promart! Vamos con toda la energía naranja.',
      false,
      'Camila Mendoza',
      'Experiencia del Cliente · Tienda Angamos',
      'Orgullo Promart',
      14
    ),
    (
      'Gracias al equipo de logística y piso de ventas por siempre dar la milla extra con una sonrisa. ¡Se siente increíble trabajar con ustedes!',
      true,
      'Naranjito Anónimo',
      '',
      '¡A darle con todo!',
      11
    ),
    (
      'Felicitaciones a cada tienda que superó sus metas este trimestre. ¡Sigamos inspirando hogares felices en todo el país!',
      false,
      'Rodrigo Paredes',
      'Operaciones & Proyectos',
      'Felicitaciones',
      19
    ),
    (
      'Hoy me tocó recibir un consejo buenazo de un compañero que me salvó el turno. ¡La buena vibra de este equipo no tiene precio!',
      true,
      'Naranjito Anónimo',
      '',
      'Buena vibra',
      8
    ),
    (
      '¡Listos desde temprano con nuestro polo naranja! Un abrazo enorme para toda la gente de cajas, asesoría y despacho.',
      false,
      'Valeria Quispe',
      'Talento & Cultura',
      'Buena vibra',
      16
    ),
    (
      'Que nunca nos falten las ganas de aprender, mejorar y celebrar cada logro grande o pequeño. ¡Vamos equipo Naranjito!',
      false,
      'Diego Salazar',
      'Innovación Digital',
      '¡A darle con todo!',
      9
    )
) as seed(content, is_anonymous, author_name, author_role, tag, likes)
where not exists (select 1 from public.wall_messages limit 1);
