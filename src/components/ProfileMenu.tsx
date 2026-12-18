"use client";

import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { ChevronDown, LogOut, Settings, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { logout } from "@/app/account-actions";
import { Avatar, type Profile } from "./Avatar";

export function ProfileMenu({
  profile,
  area,
}: {
  profile: Profile;
  area: string;
}) {
  return (
    <Menu>
      <MenuButton className="profile-button" title={profile.username}>
        <Avatar profile={profile} />
        <span className="username">{profile.username}</span>
        <ChevronDown size={16} />
      </MenuButton>
      <MenuItems
        anchor="bottom end"
        className="dropdown profile-menu"
        modal={false}
        transition
      >
        <div className="profile-caption">
          <strong>{profile.name || profile.username}</strong>
          {profile.name && <span>@{profile.username}</span>}
        </div>
        <MenuItem>
          <Link href="/impostazioni">
            <Settings size={18} />
            Impostazioni
          </Link>
        </MenuItem>
        <MenuItem>
          <Link href={area}>
            <LayoutDashboard size={18} />
            La mia area
          </Link>
        </MenuItem>
        <MenuItem>
          <button type="button" onClick={() => logout()}>
            <LogOut size={18} />
            Esci
          </button>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
}
