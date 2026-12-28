import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { INSTA_URL, MAPS_URL, WHATS_URL, TEXT } from "../data/site";

const ESCURO = "bg-[#1E2521]"; // footer
const ADDRESS = "Estrada do Camburi, 1613, Praia de Camburi, São Sebastião – SP";

// true  = barra (home) só aparece ao rolar para CIMA | false = aparece assim que sair do topo
const SHOW_ONLY_ON_SCROLL_UP = false;

/* ------------------------------------------------------------------ */
/*  HOOKS                                                              */
/* ------------------------------------------------------------------ */
export function useHeaderVisible() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const pastTop = y > 120;
      const goingUp = y < lastY;
      setVisible(pastTop && (SHOW_ONLY_ON_SCROLL_UP ? goingUp : true));
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return visible;
}

/* ------------------------------------------------------------------ */
/*  PEÇAS                                                              */
/* ------------------------------------------------------------------ */
export function LangSwitch({ lang, setLang }) {
  const btn = (code) =>
    `transition-opacity ${
      lang === code ? "opacity-100 underline underline-offset-4" : "opacity-50 hover:opacity-100"
    }`;

  return (
    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em]">
      <button
        type="button"
        aria-pressed={lang === "pt"}
        aria-label="Português"
        onClick={() => setLang("pt")}
        className={btn("pt")}
      >
        PT
      </button>
      <span aria-hidden="true" className="opacity-35">/</span>
      <button
        type="button"
        aria-pressed={lang === "en"}
        aria-label="English"
        onClick={() => setLang("en")}
        className={btn("en")}
      >
        EN
      </button>
    </div>
  );
}

function IconWhats({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function IconInsta({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M16.5 7.5v.01" />
    </svg>
  );
}

export function Social({ divider = false, iconClass = "h-5 w-5" }) {
  const link = "opacity-80 transition hover:opacity-100";
  return (
    <div className="flex items-center gap-3">
      <a
        href={WHATS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={link}
      >
        <IconWhats className={iconClass} />
      </a>
      {divider && <span aria-hidden="true" className="opacity-40">|</span>}
      <a
        href={INSTA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className={link}
      >
        <IconInsta className={iconClass} />
      </a>
    </div>
  );
}

function Logo({ className = "" }) {
  return (
    <Link to="/" className={`font-display text-2xl font-light tracking-wide ${className}`}>
      Flat Pitanga
    </Link>
  );
}

/* Header do site: barra preta que desce depois que você rola */
export function SiteHeader({ lang, setLang }) {
  const visible = useHeaderVisible();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-black/90 px-6 py-4 text-white backdrop-blur transition-transform duration-500 ease-out md:px-12 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <LangSwitch lang={lang} setLang={setLang} />
      <Logo className="text-2xl" />
      <Social divider iconClass="h-[19px] w-[19px]" />
    </header>
  );
}

function LocationBlock({ title }) {
  return (
    <div className="flex flex-col gap-1.5 md:items-center md:text-center">
      <span className="text-[11px] uppercase tracking-[0.2em] text-white/50">{title}</span>
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="border-b border-white/40 pb-0.5 text-sm transition-colors hover:border-white"
      >
        {ADDRESS}
      </a>
    </div>
  );
}

/* FOOTER – compacto: PT/EN, Insta/Wpp, Localização, direitos */
export function SiteFooter({ lang, setLang }) {
  const t = TEXT[lang];

  return (
    <footer className={`${ESCURO} border-t border-white/10 px-6 py-8 text-[#F3F1EA] md:px-12`}>
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <LangSwitch lang={lang} setLang={setLang} />
          <LocationBlock title={t.locationTitle} />
          <Social divider iconClass="h-[19px] w-[19px]" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-white/15 pt-4 text-xs text-white/70">
          <span>© {new Date().getFullYear()} Flat Pitanga</span>
          <span>{t.rights}</span>
        </div>
      </div>
    </footer>
  );
}