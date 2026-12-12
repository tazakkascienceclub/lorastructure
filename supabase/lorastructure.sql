-- Skema backend lorastructure.scientaz.id. Diterapkan ke proyek Supabase "Website science"
-- (ref rxfmwgubbmwlyxeefbdk) sebagai migrasi "lorastructure_backend" +
-- "lorastructure_helpers_private_schema". File ini sebagai catatan/cadangan.
-- Semua objek memakai awalan lorastructure_ karena proyek ini dipakai bersama situs lain.

-- 1) Tabel testimoni (tulisan atau video), dimoderasi lewat kolom status.
create table if not exists public.lorastructure_testimoni (
  id         bigint generated always as identity primary key,
  nama       text not null check (char_length(btrim(nama)) between 2 and 60),
  peran      text not null default 'tamu' check (peran in ('peserta','juri','guru','santri','tamu')),
  rating     smallint not null default 5 check (rating between 1 and 5),
  jenis      text not null default 'teks' check (jenis in ('teks','video')),
  pesan      text check (pesan is null or char_length(btrim(pesan)) between 10 and 800),
  video_path text unique check (video_path is null or video_path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(mp4|webm|mov)$'),
  bahasa     text not null default 'id' check (bahasa in ('id','en','ar')),
  status     text not null default 'menunggu' check (status in ('menunggu','disetujui','ditolak')),
  created_at timestamptz not null default now(),
  constraint lorastructure_testimoni_isi check (
    (jenis = 'teks' and pesan is not null and video_path is null) or
    (jenis = 'video' and video_path is not null))
);
create index if not exists lorastructure_testimoni_status_idx on public.lorastructure_testimoni (status, created_at desc);
alter table public.lorastructure_testimoni enable row level security;
create policy "lorastructure testimoni disetujui dibaca publik" on public.lorastructure_testimoni
  for select to anon, authenticated using (status = 'disetujui');
create policy "lorastructure testimoni kirim sebagai menunggu" on public.lorastructure_testimoni
  for insert to anon, authenticated with check (status = 'menunggu');
revoke all on public.lorastructure_testimoni from anon, authenticated;
grant select (id, nama, peran, rating, jenis, pesan, video_path, bahasa, created_at) on public.lorastructure_testimoni to anon, authenticated;
grant insert (nama, peran, rating, jenis, pesan, video_path, bahasa) on public.lorastructure_testimoni to anon, authenticated;

-- 2) Bucket privat untuk video testimoni: maks. 15 MB per file, hanya video.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lorastructure-video', 'lorastructure-video', false, 15728640,
        array['video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Fungsi pembantu kebijakan ada di skema privat (tidak terbuka lewat REST API).
create schema if not exists lorastructure_private;
revoke all on schema lorastructure_private from public;
grant usage on schema lorastructure_private to anon, authenticated;

-- Rem unggahan: maks. 10 video per jam dan total isi bucket maks. 400 MB.
create or replace function lorastructure_private.boleh_unggah()
returns boolean language sql stable security definer set search_path = '' as $$
  select (select count(*) from storage.objects
           where bucket_id = 'lorastructure-video' and created_at > now() - interval '1 hour') < 10
     and (select coalesce(sum((metadata->>'size')::bigint), 0) from storage.objects
           where bucket_id = 'lorastructure-video') < 400 * 1024 * 1024
$$;
-- Video hanya bisa diputar publik setelah testimoninya disetujui.
create or replace function lorastructure_private.video_disetujui(p_name text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.lorastructure_testimoni
                  where video_path = p_name and status = 'disetujui')
$$;
revoke all on function lorastructure_private.boleh_unggah() from public;
revoke all on function lorastructure_private.video_disetujui(text) from public;
grant execute on function lorastructure_private.boleh_unggah() to anon, authenticated;
grant execute on function lorastructure_private.video_disetujui(text) to anon, authenticated;

create policy "lorastructure video unggah" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'lorastructure-video'
    and name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(mp4|webm|mov)$'
    and lorastructure_private.boleh_unggah());
create policy "lorastructure video disetujui dibaca" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'lorastructure-video' and lorastructure_private.video_disetujui(name));

-- 3) Rem spam testimoni + pastikan video yang dirujuk benar-benar sudah diunggah.
create or replace function public.lorastructure_cek_kiriman()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  select count(*) into n from public.lorastructure_testimoni where created_at > now() - interval '10 minutes';
  if n >= 20 then
    raise exception 'Terlalu banyak kiriman, coba lagi beberapa menit lagi' using errcode = 'P0001';
  end if;
  if new.jenis = 'video' and not exists (
       select 1 from storage.objects where bucket_id = 'lorastructure-video' and name = new.video_path) then
    raise exception 'Video belum terunggah' using errcode = 'P0001';
  end if;
  return new;
end $$;
revoke all on function public.lorastructure_cek_kiriman() from public, anon, authenticated;
create trigger lorastructure_testimoni_cek before insert on public.lorastructure_testimoni
  for each row execute function public.lorastructure_cek_kiriman();
