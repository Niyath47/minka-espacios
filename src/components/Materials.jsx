import Reveal from "./Reveal";
import { waLink, IMG } from "../config";

const FABRICS = [
  {
    name: "Tejidos técnicos antimanchas",
    note: "Pensados para hostelería: uso intensivo sin perder la compostura.",
  },
  {
    name: "Terciopelo nervado",
    note: "Relieve de líneas que aporta profundidad, calidez y carácter a sillas, butacas y cortinas.",
  },
  {
    name: "Linos de doble cara",
    note: "Textura natural y versátil para vestir piezas y espacios completos.",
  },
  {
    name: "Alta resistencia",
    note: "Materiales seleccionados para espacios que no paran: restaurantes, hoteles, locales comerciales.",
  },
];

export default function Materials() {
  return (
    <section aria-labelledby="tejidos-titulo" className="bg-minka-noche py-20 text-minka-paper sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-minka-laton">Los tejidos</p>
              <h2 id="tejidos-titulo" className="mt-5 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-tight">
                Ven a conocer los tejidos <em className="text-minka-laton">antes de decidir</em>
              </h2>
              <p className="mt-6 leading-relaxed text-minka-paper/75">
                Todo lo que usamos en proyectos reales está expuesto en el showroom para verlo
                y tocarlo en persona antes de tomar ninguna decisión. Un buen material marca
                la diferencia entre una pieza que dura una temporada y una que acompaña al
                espacio durante años.
              </p>
              <p className="mt-5 leading-relaxed text-minka-paper/75">
                Detrás de cada pieza hay horas de oficio silencioso, precisión y conocimiento
                textil. Fabricación propia y tapicería profesional para desmarcar tus proyectos
                de la producción masiva.
              </p>
              <a
                href={waLink("Hola Minka, quiero ver las muestras de tejido en el showroom. ¿Cuándo puedo pasar?")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-full bg-minka-paper px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-minka-ink transition-colors hover:bg-minka-laton hover:text-minka-paper"
              >
                Ver las muestras en persona
              </a>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <img
                src={IMG("velvet-texture.jpg")}
                alt="Detalle del relieve de un terciopelo nervado en tono burdeos"
                loading="lazy"
                className="aspect-[16/7] w-full object-cover"
              />
            </Reveal>
            <div className="mt-2 divide-y divide-minka-paper/15">
              {FABRICS.map((f) => (
                <Reveal key={f.name}>
                  <div className="grid gap-1 py-5 sm:grid-cols-2 sm:gap-8">
                    <h3 className="font-display text-xl font-medium">{f.name}</h3>
                    <p className="text-sm leading-relaxed text-minka-paper/70">{f.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
