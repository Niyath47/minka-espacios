import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { BUSINESS, waLink } from "../config";

const LINKS = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Showroom", href: "#showroom" },
  { label: "Contacto", href: "#contacto" },
];

export function Wordmark({ light = false }) {
  return (
    <a href="#inicio" className="group inline-flex items-start gap-2" aria-label="Minka Espacios — inicio">
      <span
        className={`font-display text-[26px] font-semibold leading-none tracking-tight ${
          light ? "text-minka-paper" : "text-minka-ink"
        }`}
      >
        m<span className="relative inline-block">
          ı
          <span className="absolute -top-[7px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rotate-45 bg-minka-laton" aria-hidden="true" />
        </span>
        nka
      </span>
      <span
        className={`mt-[3px] text-[9px] font-semibold uppercase tracking-[0.42em] ${
          light ? "text-minka-paper/80" : "text-minka-soft"
        }`}
      >
        Espacios
      </span>
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-minka-line bg-minka-paper/95 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Wordmark light={!solid} />
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                solid ? "text-minka-ink hover:text-minka-burdeos" : "text-minka-paper hover:text-minka-laton"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink("Hola Minka, quiero consultar un proyecto a medida.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-minka-burdeos px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-minka-paper transition-colors hover:bg-minka-ink"
          >
            <MessageCircle size={15} strokeWidth={2.2} aria-hidden="true" />
            WhatsApp
          </a>
        </nav>
        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${
            solid ? "text-minka-ink" : "text-minka-paper"
          }`}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav aria-label="Menú móvil" className="border-t border-minka-line bg-minka-paper px-5 pb-6 pt-2 lg:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-minka-line/60 py-4 font-display text-2xl text-minka-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink("Hola Minka, quiero consultar un proyecto a medida.")}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-minka-burdeos px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-minka-paper"
          >
            <MessageCircle size={15} strokeWidth={2.2} aria-hidden="true" />
            Escríbenos por WhatsApp
          </a>
          <p className="mt-4 text-sm text-minka-soft">{BUSINESS.phoneDisplay}</p>
        </nav>
      )}
    </header>
  );
}
