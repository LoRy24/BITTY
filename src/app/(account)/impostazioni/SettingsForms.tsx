"use client";

import { Camera, LockKeyhole, UserRound } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Avatar, type Profile } from "@/components/Avatar";
import { changePassword, saveProfile } from "./actions";

type Result = { success?: string; error?: string };

function Feedback({ result }: { result: Result }) {
  if (result.error)
    return (
      <p className="alert" role="alert">
        {result.error}
      </p>
    );
  return (
    <p className="success" role="status">
      {result.success}
    </p>
  );
}

function useSettingsForm(action: (form: FormData) => Promise<Result>) {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<Result>({});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setResult({});
    try {
      const response = await action(new FormData(form));
      setResult(response);
      return !!response.success;
    } catch {
      setResult({ error: "Salvataggio non riuscito. Riprova." });
      return false;
    } finally {
      setPending(false);
    }
  }
  return { submit, pending, result, setResult };
}

export function SettingsForms({
  profile,
  min,
}: {
  profile: Profile;
  min: number;
}) {
  const details = useSettingsForm(saveProfile);
  const password = useSettingsForm(changePassword);
  const photo = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>();

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  function selectPhoto(input: HTMLInputElement) {
    const file = input.files?.[0];
    setPreview(undefined);
    details.setResult({});
    if (!file) return;
    if (
      !file.size ||
      file.size > 5 * 1024 * 1024 ||
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ) {
      input.value = "";
      details.setResult({
        error: "Scegli un file JPG, PNG o WebP di massimo 5 MB.",
      });
      return;
    }
    setPreview(URL.createObjectURL(file));
  }

  return (
    <div className="settings-grid">
      <form
        className="panel"
        onSubmit={async (event) => {
          if (await details.submit(event)) {
            if (photo.current) photo.current.value = "";
            setPreview(undefined);
          }
        }}
        onChangeCapture={() => details.setResult({})}
      >
        <h2>
          <UserRound /> Profilo
        </h2>
        <div className="photo-field">
          <Avatar profile={profile} preview={preview} />
          <div>
            <input
              ref={photo}
              aria-label="Foto profilo"
              hidden
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => selectPhoto(event.target)}
            />
            <button
              type="button"
              className="photo-button"
              onClick={() => photo.current?.click()}
            >
              <Camera size={18} /> Cambia foto
            </button>
            <small>JPG, PNG o WebP · Max 5 MB</small>
          </div>
        </div>
        <label>
          Nome
          <input
            name="name"
            autoComplete="name"
            maxLength={80}
            defaultValue={profile.name}
            placeholder="Il tuo nome"
          />
        </label>
        <label>
          Username
          <input
            name="username"
            required
            autoComplete="username"
            minLength={3}
            maxLength={24}
            defaultValue={profile.username}
          />
        </label>
        <Feedback result={details.result} />
        <button className="btn" disabled={details.pending}>
          {details.pending ? "Salvataggio…" : "Salva profilo"}
        </button>
      </form>
      <form
        className="panel"
        onSubmit={async (event) => {
          const form = event.currentTarget;
          if (await password.submit(event)) form.reset();
        }}
        onChange={() => password.setResult({})}
      >
        <h2>
          <LockKeyhole /> Password
        </h2>
        <input type="hidden" autoComplete="username" value={profile.username} />
        <label>
          Password attuale
          <input
            type="password"
            name="current"
            required
            autoComplete="current-password"
          />
        </label>
        <label>
          Nuova password
          <input
            type="password"
            name="password"
            minLength={min}
            required
            autoComplete="new-password"
            placeholder={`Almeno ${min} caratteri`}
          />
        </label>
        <label>
          Conferma nuova password
          <input
            type="password"
            name="confirm"
            minLength={min}
            required
            autoComplete="new-password"
          />
        </label>
        <Feedback result={password.result} />
        <button className="btn" disabled={password.pending}>
          {password.pending ? "Salvataggio…" : "Cambia password"}
        </button>
      </form>
    </div>
  );
}
