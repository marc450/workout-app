-- Travel mode: a session is logged either in the gym or in a hotel room.
alter table public.workout_sessions
  add column mode text not null default 'gym' check (mode in ('gym', 'travel'));
