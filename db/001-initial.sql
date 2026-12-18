CREATE TABLE users (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  username varchar(24) NOT NULL,
  password_hash text NOT NULL,
  role text NOT NULL CHECK (role IN ('studente', 'maestra')),
  class_number smallint,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((role = 'studente' AND class_number IS NOT NULL AND class_number BETWEEN 1 AND 5)
      OR (role = 'maestra' AND class_number IS NULL))
);
CREATE UNIQUE INDEX users_username_ci ON users (lower(username));

CREATE TABLE sessions (
  token_hash text PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE INDEX sessions_expiry ON sessions (expires_at);

-- Un proprietario identifica un lavoro personale. NULL indica un materiale di classe.
CREATE TABLE materials (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  owner_id integer REFERENCES users(id),
  class_number smallint NOT NULL CHECK (class_number BETWEEN 1 AND 5),
  subject text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('galleria', 'download', 'altro')),
  filename text NOT NULL,
  object_key text NOT NULL UNIQUE,
  description varchar(300) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX materials_personal ON materials (owner_id, id DESC) WHERE owner_id IS NOT NULL;
CREATE INDEX materials_class ON materials (class_number, subject, id DESC) WHERE owner_id IS NULL;
