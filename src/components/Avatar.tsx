export type Profile = {
  username: string;
  name: string;
  avatarId: string | null;
};

export function Avatar({
  profile,
  preview,
}: {
  profile: Profile;
  preview?: string;
}) {
  // La foto è privata. Il browser invia il cookie all'endpoint dedicato.
  const src =
    preview || (profile.avatarId && "/api/avatar?v=" + profile.avatarId);
  return (
    <span className="avatar" aria-hidden="true">
      {src ? (
        <img src={src} alt="" />
      ) : (
        Array.from(profile.name || profile.username)[0]?.toUpperCase()
      )}
    </span>
  );
}
