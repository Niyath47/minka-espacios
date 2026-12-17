import Reveal from "./Reveal";
import { waLink, IMG } from "../config";

const SERVICES = [
  {
    title: "Mobiliario a medida",
    img: "chair-mustard.jpg",
    alt: "Detalle de silla tapizada en tejido mostaza fabricada a medida",
    body: "Sofás, sillones, butacas, sillas de comedor y banquettes fabricados con las medidas exactas del espacio. Calibramos la densidad de la espuma, el cosido y el acabado según el uso que vaya a tener cada pieza.",
  },
  {
    title: "Tapicería y retapizado",
    img: "sofa-before-after.jpg",
    alt: "Sofá antes y después de su retapizado completo en el taller de Minka",
    body: "Hay piezas que vale la pena conservar: una estructura buena con un tejido que ya no acompaña. Cambiamos el tejido, la espuma si hace falta, y la pieza vuelve al espacio con personalidad nueva y solidez de siempre.",
  },
  {
    title: "Cortinas a medida y técnicas",
    img: "salon-curtains.jpg",
    alt: "Cortinas técnicas translúcidas que dividen un salón de belleza",
    body: "Confeccionamos cortinas con tejidos técnicos para hostelería, con tratamiento antimanchas, además de terciopelos con cuerpo y linos de doble cara. Para separar ambientes, vestir ventanales y dar calor a un espacio.",
  },
  {
    title: "Proyectos integrales",
    img: "showroom-plans.jpg",
    alt: "Planos de un proyecto sobre la mesa del showroom, junto a muestras de tejido",
    body: "Trabajamos codo con codo con diseñadores de interiores y negocios de hostelería: desde la primera conversación y la selección de materiales hasta la fabricación y el montaje en el local. Trae tus planos al taller y lo vemos juntos.",
  },
];

export default function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <p className="eyebrow text-minka-laton">Servicios</p>
        <h2 id="servicios-titulo" className="mt-5 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-tight">
          Qué fabricamos, <em className="text-minka-burdeos">cómo</em> lo fabricamos
        </h2>
      </Reveal>

      <div className="mt-14">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={0.05}>
            <article className="group grid gap-6 border-t border-minka-line py-10 sm:grid-cols-12 sm:items-center sm:gap-10">
              <div className="sm:col-span-4">
                <div className="overflow-hidden">
                  <img
                    src={IMG(s.img)}
                    alt={s.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] sm:aspect-[5/4]"
                  />
                </div>
              </div>
              <div className="sm:col-span-8">
                <h3 className="font-display text-2xl font-medium text-minka-ink sm:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-minka-soft">{s.body}</p>
                <a
                  href={waLink(`Hola Minka, me interesa: ${s.title}. ¿Podemos hablar de mi proyecto?`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-[12px] font-bold uppercase tracking-[0.16em] text-minka-burdeos underline decoration-minka-laton decoration-2 underline-offset-[6px] transition-colors hover:text-minka-ink"
                >
                  Consultar por WhatsApp
                </a>
              </div>
              <span className="sr-only">Servicio {i + 1} de {SERVICES.length}</span>
            </article>
          </Reveal>
        ))}
        <div className="border-t border-minka-line" aria-hidden="true" />
      </div>
    </section>
  );
}
