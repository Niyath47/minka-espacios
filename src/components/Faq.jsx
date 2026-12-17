import Reveal from "./Reveal";

const FAQS = [
  {
    q: "¿Trabajáis con diseñadores de interiores?",
    a: "Sí. Es una parte central de nuestro trabajo: fabricamos sofás, sillones, butacas, sillas de comedor y cortinas técnicas según tus planos o renders, cuidando medidas, densidades de espuma y cosidos. Puedes traer los planos al taller de Albal y lo vemos juntos.",
  },
  {
    q: "¿Hacéis muebles para restaurantes y locales comerciales?",
    a: "Sí. Fabricamos mobiliario contract a medida para hostelería y espacios comerciales en Valencia: banquettes, butacas, sillas y cortinas técnicas con materiales de alta resistencia para uso intensivo. Si el local tiene fecha de apertura, coméntaselo: planificamos la fabricación y el montaje en torno a tus plazos.",
  },
  {
    q: "¿Podéis retapizar un mueble que ya tengo?",
    a: "Sí. Si la estructura es buena, merece la pena conservarla: cambiamos el tejido y, si hace falta, la espuma. Es lo que hacemos para proyectos de interiorismo que quieren conservar una pieza singular, para locales que renuevan su imagen y para quien tiene un mueble con historia.",
  },
  {
    q: "¿Puedo visitar el showroom?",
    a: "Sí, estamos en Avinguda de les Corts Valencianes 115, Albal. El horario es de lunes a viernes, 09:00–14:00 y 15:00–18:00, con atención con cita previa. Escríbenos por WhatsApp o Instagram y concretamos la visita para ver las muestras de tejido con calma.",
  },
  {
    q: "¿Cuánto tarda un proyecto a medida?",
    a: "Cada proyecto es un proceso nuevo y los plazos dependen de las piezas y los materiales. Lo que sí hacemos siempre es hablarlo al principio: cuéntanos qué necesitas y cuándo tiene que estar listo (por ejemplo, para una apertura o el fin de una reforma) y te proponemos un calendario realista.",
  },
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-titulo" className="bg-minka-paper2/60 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-center text-minka-laton">Preguntas frecuentes</p>
          <h2 id="faq-titulo" className="mt-5 text-center font-display text-[clamp(2rem,4.5vw,3.2rem)] font-medium leading-tight">
            Antes de escribirnos
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-12 divide-y divide-minka-line border-y border-minka-line">
            {FAQS.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-medium text-minka-ink marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-minka-ink/25 text-lg leading-none transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-minka-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
