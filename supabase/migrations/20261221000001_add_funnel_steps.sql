-- Tracciamento funnel di negozio: da ingresso cliente fino al "sì, accetto il preventivo"
-- Complementare agli ordini: un ordine nasce solo quando il preventivo viene accettato.

create table if not exists public.funnel_steps (
  id uuid primary key default gen_random_uuid(),
  
  -- Tappa 1: Ingresso
  data_ingresso date not null,
  ora_ingresso time,
  canale_ingresso text check (canale_ingresso in (
    'walk_in', 'telefono', 'email', 'whatsapp', 
    'instagram', 'google', 'passaparola', 'altro'
  )),
  nuovo_cliente boolean not null default false,
  
  -- Tappa 2: Ascolto
  cosa_cerca text,
  occasione text,
  per_chi text,
  budget_dichiarato integer,
  
  -- Tappa 3: Proposta
  proposta_descrizione text,
  oggetto_proposto text check (oggetto_proposto in ('nostro_oggetto', 'oggetto_cliente')),
  minuti_consulenza integer,
  
  -- Tappa 4: Preventivo
  preventivo_importo integer,
  preventivo_data date,
  preventivo_scritto boolean,
  
  -- Tappa 5: Sì
  status text not null check (status in (
    'in_attesa', 'si_subito', 'si_dopo', 'non_accettato', 'convertito_ordine'
  )) default 'in_attesa',
  data_si date,
  giorni_riflessione integer,
  motivo_no text check (motivo_no in (
    'prezzo', 'ci_pensa', 'tempi', 'deve_chiedere', 'oggetto_assente', 'altro', null
  )),
  
  -- Follow-up
  data_richiamata_prevista date,
  richiamato boolean default false,
  data_richiamata timestamp,
  
  -- Linking
  ordine_id uuid references public.orders(id) on delete set null,
  cliente_nome text not null,
  cliente_telefono text,
  cliente_email text,
  
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- RLS: stessi permessi di orders
alter table public.funnel_steps enable row level security;

create policy "users can view own funnel_steps"
  on public.funnel_steps for select
  using (auth.uid() is not null);

create policy "users can insert funnel_steps"
  on public.funnel_steps for insert
  with check (auth.uid() is not null);

create policy "users can update own funnel_steps"
  on public.funnel_steps for update
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

create policy "users can delete own funnel_steps"
  on public.funnel_steps for delete
  using (auth.uid() is not null);

-- Indici
create index idx_funnel_steps_data_ingresso on public.funnel_steps(data_ingresso desc);
create index idx_funnel_steps_status on public.funnel_steps(status);
create index idx_funnel_steps_canale on public.funnel_steps(canale_ingresso);
create index idx_funnel_steps_ordine_id on public.funnel_steps(ordine_id);
