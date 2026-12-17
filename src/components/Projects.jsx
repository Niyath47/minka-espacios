import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { IMG } from "../config";

const PROJECTS = [
  {
    img: "restaurant-cream.jpg",
    alt: "Salón de restaurante con banquette tapizada, sillas a medida y cortinas translúcidas hasta el techo",
    type: "Restaurante",
    detail: "Banquette, sillas y cortinas técnicas",
  },
  {
    img: "restaurant-dark.jpg",
    alt: "Comedor íntimo de restaurante con cortinas color óxido y sillas tapizadas a medida",
    type: "Restaurante",
    detail: "Comedor fabricado a medida",
  },
  {
    img: "cafe-blue-curves.jpg",
    alt: "Cafetería con banquette curva azul pálido y sillas de formas redondeadas fabricadas a medida",
    type: "Cafetería",
    detail: "Banquette curva a medida",
  },
  {
    img: "salon-curtains.jpg",
    alt: "Salón de belleza dividido por cortinas técnicas translúcidas en tonos oliva y óxido",
    type: "Salón de belleza",
    detail: "Cortinas técnicas que dividen el espacio",
  },
  {
    img: "space-red-sofa.jpg",
    alt: "Espacio comercial con sofá curvo rojo a medida y cortinas al fondo",
    type: "Espacio comercial",
    detail: "Sofá curvo a medida",
  },
  {
    img: "restaurant-ribbed.jpg",
    alt: "Detalle de banquette y sillas tapizadas en terciopelo nervado color caramelo en un restaurante",
    type: "Restaurante",
    detail: "Tapizado en terciopelo nervado",
  },
];

export default function Projects() {
  const railRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const scrollBy = (dir) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo" className="bg-minka-paper2/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-minka-laton">Proyectos recientes</p>
            <h2 id="proyectos-titulo" className="mt-5 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-tight">
              Piezas que ya están <em className="text-minka-burdeos">trabajando</em> en espacios reales
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="hidden gap-3 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Ver proyectos anteriores"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-minka-ink/25 text-minka-ink transition-colors hover:border-minka-ink hover:bg-minka-ink hover:text-minka-paper"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Ver proyectos siguientes"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-minka-ink/25 text-minka-ink transition-colors hover:border-minka-ink hover:bg-minka-ink hover:text-minka-paper"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.1}>
        <div
          ref={railRef}
          onScroll={onScroll}
          tabIndex={0}
          role="region"
          aria-label="Galería de proyectos. Desliza para ver más imágenes"
          className="rail mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {PROJECTS.map((p) => (
            <figure key={p.img} className="w-[78vw] shrink-0 snap-start sm:w-[400px]">
              <div className="overflow-hidden">
                <img
                  src={IMG(p.img)}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-display text-lg font-medium text-minka-ink">{p.type}</span>
                <span className="text-right text-sm text-minka-soft">{p.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-5 sm:px-8" aria-hidden="true">
          <div className="h-[2px] w-full bg-minka-line">
            <div className="h-full bg-minka-burdeos transition-[width] duration-200" style={{ width: `${Math.max(progress * 100, 6)}%` }} />
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-7xl px-5 text-sm text-minka-soft sm:px-8">
          Espacios de hostelería e interiorismo en Valencia. Más proyectos, cada semana, en{" "}
          <a
            href="https://www.instagram.com/minkaespacios/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-minka-burdeos underline decoration-minka-laton decoration-2 underline-offset-4 hover:text-minka-ink"
          >
            Instagram @minkaespacios
          </a>
          .
        </p>
      </Reveal>
    </section>
  );
}
