import { motion } from "framer-motion";
import { HeroHardware } from "./Hardware";

const pillars = [
  { value: "24/7", label: "Operación en vivo" },
  { value: "CAN", label: "Telemetría directa" },
  { value: "1", label: "Fuente de verdad" },
];

export function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero__content"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero__eyebrow mono">
          SynecT · Plataforma Orion Fleet Control
        </p>
        <h1 className="hero__title">
          Del dato bruto
          <br />
          <span className="hero__title-accent">a la decisión.</span>
        </h1>
        <p className="hero__subhead">
          Seguimiento y auditoría de flotas para minería, escolta y operaciones
          de misión crítica — una sola verdad operativa, sin depender de planillas
          ni WhatsApp.
        </p>
        <ul className="hero__bullets">
          <li>Mapa en vivo con telemetría en contexto</li>
          <li>Viajes forenses con evidencia auditable</li>
          <li>Inteligencia anclada a datos reales</li>
        </ul>
        <div className="hero__cta">
          <a href="#demo" className="btn-primary">
            Ver la plataforma
            <span aria-hidden>→</span>
          </a>
          <a href="#contacto" className="btn-ghost">
            Solicitar demo
          </a>
        </div>
        <ul className="hero__stats">
          {pillars.map((s, i) => (
            <motion.li
              key={s.label}
              className="hero__stat glass"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <span className="hero__stat-value mono">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        className="hero__visual"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.35 }}
      >
        <div className="hero__orb hero__orb--1" aria-hidden />
        <div className="hero__orb hero__orb--2" aria-hidden />
        <HeroHardware />
      </motion.div>
    </section>
  );
}
