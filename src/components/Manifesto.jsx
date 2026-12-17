import Reveal from "./Reveal";
import { IMG } from "../config";

export default function Manifesto() {
  return (
    <section aria-labelledby="manifiesto-titulo" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-minka-laton">Nuestra manera de trabajar</p>
            <h2
              id="manifiesto-titulo"
              className="mt-6 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.12] text-minka-ink"
            >
              No trabajamos con series ni con catálogos. Cada proyecto es un proceso nuevo.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-minka-soft sm:text-lg">
              La diferencia entre ir a una tienda de muebles y trabajar con Minka es la misma
              que hay entre comprar un traje de la percha y encargar uno a medida. En una tienda
              eliges entre lo que hay. Nosotros fabricamos lo que necesitas: con las medidas
              exactas del espacio, el tejido que ese proyecto requiere y el nivel de acabado
              que el uso va a demandar.
            </p>
            <p className="mt-5 max-w-xl font-display text-xl italic leading-relaxed text-minka-burdeos sm:text-2xl">
              «Hay una conversación, unos planos, una selección de materiales y una pieza que
              al final encaja exactamente donde tiene que encajar.»
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-5">
          <figure>
            <img
              src={IMG("taller-craftsman.jpg")}
              alt="Artesano midiendo la madera de una estructura en el taller de Minka"
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full lg:max-h-[560px]"
              loading="lazy"
            />
            <figcaption className="mt-3 text-sm text-minka-soft">
              Lo que diferencia a un taller de una tienda: oficio, manos y tiempo por pieza.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
