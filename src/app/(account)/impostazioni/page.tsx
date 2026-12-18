import { requireUser, minimumPasswordLength } from "@/lib/auth";
import { SettingsForms } from "./SettingsForms";

export const metadata = { title: "Impostazioni" };

export default async function Settings() {
  const user = await requireUser();
  return (
    <section className="settings">
      <h1>Impostazioni</h1>
      <SettingsForms
        profile={{
          name: user.display_name ?? "",
          username: user.username,
          avatarId: user.avatar_id,
        }}
        min={minimumPasswordLength(user.role)}
      />
    </section>
  );
}
