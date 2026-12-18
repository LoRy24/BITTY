"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import {
  Check,
  House,
  GraduationCap,
  School,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";

const pages = [
  { href: "/", name: "Home", icon: House },
  { href: "/scuola", name: "Scuola", icon: School },
  { href: "/maestre", name: "Maestre", icon: GraduationCap },
];

export function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="mainnav" aria-label="Navigazione principale">
      {pages.map(({ href, name, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
        >
          <Icon size={19} />
          {name}
        </Link>
      ))}
    </nav>
  );
}

const themes = [
  { id: "system", label: "Sistema", icon: Monitor },
  { id: "light", label: "Chiaro", icon: Sun },
  { id: "dark", label: "Scuro", icon: Moon },
];

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!picker.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div
      className="theme-picker"
      ref={picker}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        className="theme-trigger"
        ref={trigger}
        aria-label="Scegli tema"
        title="Scegli tema"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <Sun className="sun" />
        <Moon className="moon" />
      </button>
      {open && (
        <div className="theme-options" role="group" aria-label="Tema">
          {themes.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              aria-pressed={id === theme}
              onClick={() => {
                setTheme(id);
                close();
              }}
            >
              <Icon size={18} />
              {label}
              {id === theme && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
