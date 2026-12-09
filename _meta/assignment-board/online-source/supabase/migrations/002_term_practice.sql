begin;

create table if not exists public.term_practice_checkpoints (
  user_id uuid not null references auth.users(id) on delete cascade,
  checkpoint_key text not null,
  changed_at bigint not null,
  value jsonb not null,
  primary key (user_id, checkpoint_key)
);

create table if not exists public.term_practice_attempts (
  sequence bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  attempt_id uuid not null,
  answer jsonb not null,
  unique (user_id, attempt_id)
);

create index if not exists term_practice_attempts_owner_sequence
  on public.term_practice_attempts (user_id, sequence desc);

alter table public.term_practice_checkpoints enable row level security;
alter table public.term_practice_attempts enable row level security;
revoke all on public.term_practice_checkpoints, public.term_practice_attempts from public, anon, authenticated;
grant select, insert, update on public.term_practice_checkpoints to service_role;
grant select, insert on public.term_practice_attempts to service_role;
grant usage on sequence public.term_practice_attempts_sequence_seq to service_role;

create or replace function public.term_practice_save(p_user uuid, p_checkpoints jsonb, p_attempts jsonb)
returns void language sql security invoker set search_path = '' as $$
  insert into public.term_practice_checkpoints as previous (user_id, checkpoint_key, changed_at, value)
    select p_user, entry.key, entry.stamp, entry.value
    from pg_catalog.jsonb_to_recordset(p_checkpoints) as entry(key text, stamp bigint, value jsonb)
    order by entry.key
    on conflict (user_id, checkpoint_key) do update set
      changed_at = excluded.changed_at,
      value = excluded.value
    where previous.changed_at <= excluded.changed_at;

  insert into public.term_practice_attempts (user_id, attempt_id, answer)
    select p_user, (entry->>'id')::uuid, entry
    from pg_catalog.jsonb_array_elements(p_attempts) as entry
    on conflict (user_id, attempt_id) do nothing;
$$;

create or replace function public.term_practice_read(p_user uuid, p_before bigint default null)
returns jsonb language sql security invoker set search_path = '' as $$
  with page as (
    select sequence, answer from public.term_practice_attempts
      where user_id = p_user and (p_before is null or sequence < p_before)
      order by sequence desc limit 101
  ), history as (
    select sequence, answer from page order by sequence desc limit 100
  ), latest as (
    select distinct on (answer->>'topic', answer->>'word', answer->>'phase') answer
      from public.term_practice_attempts where user_id = p_user and p_before is null
      order by answer->>'topic', answer->>'word', answer->>'phase', (answer->>'time')::bigint desc, sequence desc
  )
  select pg_catalog.jsonb_build_object(
    'checkpoints', case when p_before is null then coalesce((
      select pg_catalog.jsonb_object_agg(checkpoint_key, value)
      from public.term_practice_checkpoints where user_id = p_user
    ), '{}'::jsonb) else '{}'::jsonb end,
    'latest', coalesce((select pg_catalog.jsonb_agg(answer) from latest), '[]'::jsonb),
    'attempts', coalesce((select pg_catalog.jsonb_agg(answer order by sequence desc) from history), '[]'::jsonb),
    'before', case when (select count(*) from page) > 100 then (select min(sequence) from history) end
  );
$$;

revoke all on function public.term_practice_save(uuid, jsonb, jsonb), public.term_practice_read(uuid, bigint) from public, anon, authenticated;
grant execute on function public.term_practice_save(uuid, jsonb, jsonb), public.term_practice_read(uuid, bigint) to service_role;

notify pgrst, 'reload schema';
commit;
