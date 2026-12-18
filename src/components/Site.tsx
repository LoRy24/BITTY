import bitty from "../../public/immagini/bitty.png";
import { currentUser, areaFor } from "@/lib/auth";
import { ProfileMenu } from "./ProfileMenu";
import { Web } from "./BittyWeb";
import { Navigation, ThemePicker } from "./Navigation";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode, type CSSProperties } from "react";
import {
  ArrowLeft,
  ChevronRight,
  House,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export function Mascot({
  size,
  preload = false,
}: {
  size: number;
  preload?: boolean;
}) {
  return (
    <Image
      src={bitty}
      width={size}
      height={size}
      alt="Bitty"
      preload={preload}
    />
  );
}

export async function Header() {
  const user = await currentUser();
  return (
    <header className="topbar">
      <div className="wrap header-content">
        <Link href="/" className="brand" aria-label="BITTY, pagina iniziale">
          <Mascot size={66} />
          <strong>BITTY</strong>
        </Link>
        <Navigation />
        <div className="actions">
          <ThemePicker />
          {user ? (
            <ProfileMenu
              area={areaFor(user.role)}
              profile={{
                name: user.display_name ?? "",
                username: user.username,
                avatarId: user.avatar_id,
              }}
            />
          ) : (
            <>
              <Link className="login-link" href="/login">
                <UserRound size={18} /> Accedi
              </Link>
              <Link className="btn small" href="/register">
                Registrati
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Link className="brand" href="/">
          <Mascot size={48} />
          <strong>BITTY</strong>
        </Link>
        <span>Ogni filo collega una nuova scoperta.</span>
        <nav aria-label="Piè di pagina">
          <Link href="/scuola">Scuola</Link>
          <Link href="/maestre">Maestre</Link>
          <Link href="/account">La mia area</Link>
        </nav>
      </div>
    </footer>
  );
}

export function tint(color: string) {
  return { "--tint": color } as CSSProperties;
}

type Crumb = { label: string; href?: string };
export function SchoolPage({
  crumbs,
  children,
}: {
  crumbs: Crumb[];
  children: ReactNode;
}) {
  return (
    <>
      <main className="page-wrap wrap">
        <nav className="crumbs" aria-label="Percorso">
          <Link href="/">
            <House size={16} />
            Home
          </Link>
          {crumbs.map(({ label, href }) => (
            <Fragment key={label}>
              {" "}
              <ChevronRight size={14} />{" "}
              {href ? <Link href={href}>{label}</Link> : label}
            </Fragment>
          ))}
        </nav>
        {children}
      </main>
      <Footer />
    </>
  );
}

export function Banner({
  eyebrow,
  title,
  text,
  color,
  icon: Icon,
  size = 125,
}: {
  eyebrow: string;
  title: string;
  text: string;
  color: string;
  icon?: LucideIcon;
  size?: number;
}) {
  return (
    <header className="banner" style={tint(color)}>
      <div>
        <small>{eyebrow}</small>
        <h1>
          {Icon && <Icon />} {title}
        </h1>
        {text}
      </div>
      <div className="banner-art" aria-hidden="true">
        <Web />
        <Mascot size={size} />
      </div>
    </header>
  );
}

export function Bar({
  children,
  color = "#66508F",
  id,
}: {
  children: ReactNode;
  color?: string;
  id?: string;
}) {
  return (
    <h2 className="bar" id={id} style={tint(color)}>
      {children}
    </h2>
  );
}

export function BackHome() {
  return (
    <p className="back">
      <Link href="/">
        <ArrowLeft size={18} /> Torna alla home
      </Link>
    </p>
  );
}
