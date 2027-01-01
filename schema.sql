create table membres (
  id bigint generated always as identity primary key,
  nom text not null,
  statut text not null check (statut in ('Étudiant','Professionnel')),
  specialites text not null,
  fonction text default 'Membre',
  travaux_academiques text default '',
  travaux_professionnels text default '',
  publie boolean not null default false -- true seulement avec l'accord du membre
);
create table activites (
  id bigint generated always as identity primary key,
  titre text not null,
  date_activite date not null,
  description text default ''
);
alter table membres enable row level security;
alter table activites enable row level security;
grant select on membres, activites to anon;
create policy "lecture publique" on membres for select to anon using (publie);
create policy "lecture publique" on activites for select to anon using (true);
