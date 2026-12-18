import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { MapPin, type LucideIcon } from "lucide-react";

export function Mascot({
  size,
  preload = false,
}: {
  size: number;
  preload?: boolean;
}) {
  return (
    <Image
      src="/immagini/bitty.png"
      width={size}
      height={size}
      alt="Bitty"
      preload={preload}
    />
  );
}

const navigation = [
  ["/", "Home"],
  ["/scuola", "Scuola"],
  ["/maestre", "Maestre"],
  ["/login", "Accedi"],
  ["/register", "Registrati"],
];

export function Header({ home = false }: { home?: boolean }) {
  return (
    <header className={home ? "topbar" : "inner-header"}>
      <Link href="/" className="brand">
        <Mascot size={home ? 68 : 76} />
        <span>
          <strong>BITTY</strong>
          <small>IL RAGNETTO DELLA CONOSCENZA</small>
        </span>
      </Link>
      <nav
        aria-label="Navigazione principale"
        className={home ? "mainnav" : "inner-nav"}
      >
        {navigation.map(([href, label]) => (
          <Link key={href} href={href}>
            {label.toUpperCase()}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer({ home = false }: { home?: boolean }) {
  return (
    <footer className={home ? "home-footer" : "inner-footer"}>
      <b>BITTY</b> · Ogni filo collega una nuova scoperta.
      <br />
      {home && <br />}
      <small>Portale scolastico · La rete della conoscenza</small>
    </footer>
  );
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
      <Header />
      <main className="page-wrap">
        <nav className="crumbs" aria-label="Percorso">
          <MapPin size={14} /> <Link href="/">Home</Link>
          {crumbs.map(({ label, href }) => (
            <Fragment key={label}>
              {" "}
              › {href ? <Link href={href}>{label}</Link> : label}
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
  ink = "#493675",
  icon: Icon,
  size = 125,
}: {
  eyebrow: string;
  title: string;
  text: string;
  color: string;
  ink?: string;
  icon?: LucideIcon;
  size?: number;
}) {
  return (
    <header className="banner" style={{ backgroundColor: color }}>
      <div>
        <small style={{ color: ink }}>{eyebrow}</small>
        <h1 style={{ color: ink }}>
          {Icon && <Icon />} {title}
        </h1>
        {text}
      </div>
      <Mascot size={size} />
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
    <h2 className="bar" id={id} style={{ backgroundColor: color }}>
      {children}
    </h2>
  );
}

export function BackHome() {
  return (
    <p className="back">
      <Link href="/">← Torna alla HOME</Link>
    </p>
  );
}
