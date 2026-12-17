import { MapPin, Clock, Phone } from "lucide-react";
import { InstagramIcon } from "./icons.jsx";
import Reveal from "./Reveal";
import { BUSINESS, IMG } from "../config";

export default function Showroom() {
  return (
    <section id="showroom" aria-labelledby="showroom-titulo" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <figure>
            <img
              src={IMG("showroom-exterior.jpg")}
              alt="Fachada del showroom de Minka Espacios en Avinguda de les Corts Valencianes, Albal"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-3 text-sm text-minka-soft">
              El nuevo espacio de Minka en Albal, a unos minutos de Valencia.
            </figcaption>
          </figure>
        </Reveal>
        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <p className="eyebrow text-minka-laton">Showroom y taller</p>
            <h2 id="showroom-titulo" className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-tight">
              Pásate a ver, tocar y <em className="text-minka-burdeos">conversar</em>
            </h2>
            <p className="mt-6 leading-relaxed text-minka-soft">
              Si eres diseñador o diseñadora de interiores y quieres venir con los planos de un
              proyecto, quedamos en el taller y lo vemos juntos. Si tienes un local y no sabes
              por dónde empezar, ven a ver las muestras y lo hablamos. Sin compromiso.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <dl className="mt-9 space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-minka-laton" size={20} aria-hidden="true" />
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-minka-ink">Dirección</dt>
                  <dd className="mt-1.5 leading-relaxed text-minka-soft">
                    {BUSINESS.addressLines[0]}
                    <br />
                    {BUSINESS.addressLines[1]}
                  </dd>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-[12px] font-bold uppercase tracking-[0.16em] text-minka-burdeos underline decoration-minka-laton decoration-2 underline-offset-[6px] hover:text-minka-ink"
                  >
                    Cómo llegar
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 shrink-0 text-minka-laton" size={20} aria-hidden="true" />
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-minka-ink">Horario</dt>
                  <dd className="mt-1.5 leading-relaxed text-minka-soft">
                    Lunes a viernes: 09:00 – 14:00 h y 15:00 – 18:00 h
                    <br />
                    Atención con cita previa
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-minka-laton" size={20} aria-hidden="true" />
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-minka-ink">Teléfono / WhatsApp</dt>
                  <dd className="mt-1.5">
                    <a href={BUSINESS.phoneHref} className="font-display text-xl text-minka-ink hover:text-minka-burdeos">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <InstagramIcon size={20} className="mt-1 shrink-0 text-minka-laton" />
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-minka-ink">Instagram</dt>
                  <dd className="mt-1.5">
                    <a
                      href={BUSINESS.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="font-display text-xl text-minka-ink hover:text-minka-burdeos"
                    >
                      @minkaespacios
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
