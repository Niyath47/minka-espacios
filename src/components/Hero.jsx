import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { MessageCircle, ArrowDown } from "lucide-react";
import { waLink, IMG } from "../config";

const STRIP = ["Sofás y banquettes", "Butacas y sillones", "Sillas de comedor", "Cortinas técnicas", "Retapizado"];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 110]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.05, 1.15]);

  return (
    <section id="inicio" ref={ref} className="relative flex min-h-svh flex-col overflow-hidden bg-minka-noche">
      <motion.img
        src={IMG("restaurant-dark.jpg")}
        alt="Comedor de restaurante con cortinas y mobiliario fabricados a medida por Minka Espacios"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ y, scale }}
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-minka-noche/85 via-minka-noche/25 to-minka-noche/40" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-10 pt-32 sm:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="eyebrow mb-5 text-minka-laton"
        >
          Taller · Showroom — Albal, Valencia
        </motion.p>
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl font-display text-[clamp(2.6rem,7vw,5.2rem)] font-medium leading-[1.04] text-minka-paper"
        >
          Muebles hechos <em className="text-minka-laton" style={{ textShadow: "0 1px 14px rgba(23,19,16,0.55)" }}>a la medida</em> de tu proyecto
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-minka-paper/85 sm:text-lg"
        >
          Mobiliario contract, tapicería y cortinas técnicas fabricados desde cero en nuestro
          taller de Albal, para proyectos de hostelería, interiorismo y espacios comerciales
          en Valencia.
        </motion.p>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.44 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href={waLink("Hola Minka, tengo un proyecto y me gustaría consultaros.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-minka-paper px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-minka-ink transition-colors hover:bg-minka-laton hover:text-minka-paper"
          >
            <MessageCircle size={16} strokeWidth={2.2} aria-hidden="true" />
            Cuéntanos tu proyecto
          </a>
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2.5 rounded-full border border-minka-paper/50 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-minka-paper transition-colors hover:border-minka-paper hover:bg-minka-paper/10"
          >
            Ver proyectos
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.ul
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-minka-paper/20 pt-5"
          aria-label="Productos a medida"
        >
          {STRIP.map((item) => (
            <li key={item} className="text-[11px] font-semibold uppercase tracking-[0.22em] text-minka-paper/75">
              {item}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
