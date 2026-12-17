import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { BUSINESS, waLink } from "../config";

const TYPES = [
  "Hostelería (restaurante, bar, cafetería…)",
  "Proyecto de interiorismo",
  "Local comercial u oficina",
  "Particular (mi casa)",
  "Retapizado de una pieza",
];

const inputCls =
  "w-full rounded-none border border-minka-line bg-minka-paper px-4 py-3.5 text-minka-ink placeholder:text-minka-soft/70 focus:border-minka-laton focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", type: TYPES[0], phone: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Cuéntanos tu nombre para poder responderte.");
      return;
    }
    if (!form.message.trim()) {
      setError("Cuéntanos brevemente qué necesitas fabricar o retapizar.");
      return;
    }
    setError("");
    const lines = [
      `Hola Minka, soy ${form.name.trim()}.`,
      `Tipo de proyecto: ${form.type}`,
      form.phone.trim() ? `Mi teléfono: ${form.phone.trim()}` : null,
      `Proyecto: ${form.message.trim()}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-minka-laton">Contacto</p>
            <h2 id="contacto-titulo" className="mt-5 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-tight">
              El primer paso es <em className="text-minka-burdeos">una conversación</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-minka-soft">
              Cuéntanos qué espacio tienes, qué necesitas fabricar y cuándo tiene que estar
              listo. Te respondemos por WhatsApp con los siguientes pasos.
            </p>
            <div className="mt-8 space-y-3">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-3 font-display text-2xl text-minka-ink transition-colors hover:text-minka-burdeos"
              >
                <Phone size={20} className="text-minka-laton" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <p className="text-sm text-minka-soft">Lunes a viernes, 09:00–14:00 y 15:00–18:00</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={submit} noValidate className="border border-minka-line bg-minka-paper2/50 p-6 sm:p-8" aria-describedby="form-ayuda">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="nombre" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-minka-ink">
                  Tu nombre *
                </label>
                <input id="nombre" name="nombre" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Ej. Marta" className={inputCls} />
              </div>
              <div>
                <label htmlFor="telefono" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-minka-ink">
                  Tu teléfono (opcional)
                </label>
                <input id="telefono" name="telefono" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="600 000 000" className={inputCls} />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="tipo" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-minka-ink">
                Tipo de proyecto
              </label>
              <select id="tipo" name="tipo" value={form.type} onChange={set("type")} className={inputCls}>
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-5">
              <label htmlFor="mensaje" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-minka-ink">
                ¿Qué necesitas? *
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={4}
                value={form.message}
                onChange={set("message")}
                placeholder="Ej. Necesito 6 sillas y una banquette para un restaurante en Valencia, para finales de mes…"
                className={inputCls}
              />
            </div>
            {error && (
              <p role="alert" className="mt-4 text-sm font-medium text-minka-burdeos">
                {error}
              </p>
            )}
            {sent && (
              <p role="status" className="mt-4 text-sm font-medium text-minka-burdeos">
                Hemos abierto WhatsApp con tu mensaje listo para enviar. Si no se ha abierto, escríbenos al {BUSINESS.phoneDisplay}.
              </p>
            )}
            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-minka-burdeos px-8 py-4 text-[12px] font-bold uppercase tracking-[0.16em] text-minka-paper transition-colors hover:bg-minka-ink sm:w-auto"
            >
              <MessageCircle size={16} strokeWidth={2.2} aria-hidden="true" />
              Enviar por WhatsApp
            </button>
            <p id="form-ayuda" className="mt-4 text-sm text-minka-soft">
              Al enviar, se abre WhatsApp con el mensaje preparado. Sin formularios eternos ni esperas.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
