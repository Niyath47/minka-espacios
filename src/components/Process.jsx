import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { IMG } from "../config";

const STEPS = [
  {
    title: "Conversación",
    img: "showroom-plans.jpg",
    alt: "Planos y muestras de tejido sobre la mesa de trabajo del showroom de Minka",
    body: "Todo empieza con una conversación. Escuchamos qué necesita el espacio: medidas, uso, plazos. Si vienes con planos o un render, lo analizamos contigo en el taller antes de fabricar nada.",
  },
  {
    title: "Materiales",
    img: "swatches-fan.jpg",
    alt: "Muestras de tejidos de temporada desplegadas en el showroom de Minka",
    body: "En el showroom de Albal puedes ver y tocar las muestras de temporada: tejidos técnicos antimanchas para hostelería, terciopelos nervados, linos de doble cara y materiales de alta resistencia para uso intensivo.",
  },
  {
    title: "Fabricación",
    img: "taller-craftsman.jpg",
    alt: "Artesano midiendo la madera de una estructura en el taller de Minka",
    body: "En el taller no automatizamos procesos: cada pliegue y cada costura es revisada por manos artesanas que cuidan el acabado interior tanto como la apariencia externa. Estructuras construidas para durar.",
  },
  {
    title: "Montaje",
    img: "restaurant-ribbed.jpg",
    alt: "Banquette y sillas tapizadas ya instaladas en el salón de un restaurante",
    body: "El resultado es ver cómo encajan las piezas al final: medidas exactas, materiales correctos y plazos respetados, para que el espacio esté listo cuando el local abra o la reforma termine.",
  },
];

export default function Process() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="proceso" aria-labelledby="proceso-titulo" className="bg-minka-paper2/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-minka-laton">Proceso</p>
          <h2 id="proceso-titulo" className="mt-5 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-tight">
            De la primera conversación <em className="text-minka-burdeos">al montaje</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative hidden lg:block">
            <div className="sticky top-28 overflow-hidden">
              {STEPS.map((s, i) => (
                <img
                  key={s.title}
                  src={IMG(s.img)}
                  alt={i === active ? s.alt : ""}
                  aria-hidden={i !== active}
                  loading="lazy"
                  className={`aspect-[4/5] w-full object-cover transition-opacity duration-700 ${
                    i === active ? "relative opacity-100" : "absolute inset-0 opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
          <div>
            {STEPS.map((s, i) => (
              <article
                key={s.title}
                ref={(el) => (stepRefs.current[i] = el)}
                data-index={i}
                className="border-t border-minka-line py-10 first:border-t-0 first:pt-0 lg:py-14"
                aria-current={i === active ? "step" : undefined}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-minka-laton">
                  Paso {i + 1}
                </p>
                <h3 className="mt-3 font-display text-3xl font-medium text-minka-ink">{s.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-minka-soft">{s.body}</p>
                <img
                  src={IMG(s.img)}
                  alt={s.alt}
                  loading="lazy"
                  className="mt-6 aspect-[16/10] w-full object-cover lg:hidden"
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
