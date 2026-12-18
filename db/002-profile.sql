-- Gli account esistenti usano lo username e l'iniziale finché il profilo è vuoto.
ALTER TABLE users
  ADD COLUMN display_name varchar(80),
  ADD COLUMN avatar_id uuid;
