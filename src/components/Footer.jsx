import { ArrowUp } from "lucide-react";
import { InstagramIcon } from "./icons.jsx";
import { Wordmark } from "./Nav";
import { BUSINESS } from "../config";

export default function Footer() {
  return (
    <footer className="border-t border-minka-line bg-minka-paper">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-minka-soft">
              Mobiliario contract, tapicería y cortinas a medida, fabricados en Albal para
              Valencia.
            </p>
          </div>
          <nav aria-label="Pie de página" className="flex gap-16">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-minka-ink">Explora</p>
              <ul className="mt-4 space-y-2.5 text-sm text-minka-soft">
                <li><a className="hover:text-minka-burdeos" href="#proyectos">Proyectos</a></li>
                <li><a className="hover:text-minka-burdeos" href="#servicios">Servicios</a></li>
                <li><a className="hover:text-minka-burdeos" href="#proceso">Proceso</a></li>
                <li><a className="hover:text-minka-burdeos" href="#showroom">Showroom</a></li>
                <li><a className="hover:text-minka-burdeos" href="#contacto">Contacto</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-minka-ink">Visítanos</p>
              <address className="mt-4 text-sm not-italic leading-relaxed text-minka-soft">
                Avinguda de les Corts
                <br />
                Valencianes, 115
                <br />
                46470 Albal · Valencia
              </address>
              <p className="mt-3 text-sm text-minka-soft">
                Lun–vie: 09:00–14:00 · 15:00–18:00
                <br />
                Con cita previa
              </p>
            </div>
          </nav>
          <div className="flex flex-col items-start gap-4">
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-minka-ink/25 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-minka-ink transition-colors hover:border-minka-ink hover:bg-minka-ink hover:text-minka-paper"
            >
              <InstagramIcon size={15} />
              @minkaespacios
            </a>
            <a href="#inicio" className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-minka-soft hover:text-minka-burdeos">
              <ArrowUp size={14} aria-hidden="true" /> Volver arriba
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-minka-line pt-6 text-sm text-minka-soft">
          <p>© {new Date().getFullYear()} Minka Espacios · Albal, Valencia</p>
          <p>
            <a href={BUSINESS.phoneHref} className="hover:text-minka-burdeos">
              {BUSINESS.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
