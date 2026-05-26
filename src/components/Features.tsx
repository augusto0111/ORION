import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    tag: "Operación",
    title: "Un mapa que no miente",
    desc: "Estado por unidad, trails de flota y telemetría en contexto. Diseñado para turnos largos y poca luz — dark-first, datos primero.",
    metric: "Multi-flota",
    metricLabel: "visión unificada",
  },
  {
    tag: "Auditoría",
    title: "Del viaje a la evidencia",
    desc: "Línea de tiempo forense: geometría de ruta, eventos severos, alertas y score por viaje — no por suposiciones.",
    metric: "Forense",
    metricLabel: "trazabilidad por viaje",
  },
  {
    tag: "Inteligencia",
    title: "Señales, no adornos",
    desc: "Insights deterministas sobre datos reales. Asistente que consulta la base — cifras ancladas, sin alucinación operativa.",
    metric: "Anclada",
    metricLabel: "a datos reales",
  },
  {
    tag: "Integración",
    title: "Hardware que escala",
    desc: "Dispositivo propio sobre CAN bus, identidad IMEI→VIN. El hardware asegura el dato; SynecT lo convierte en operación visible.",
    metric: "CAN",
    metricLabel: "bus vehicular nativo",
  },
];

export function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="plataforma" className="features" ref={ref}>
      <motion.div
        className="features__header"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <p className="section-tag">Plataforma</p>
        <h2 className="section-title">
          Una consola.
          <br />
          Toda la operación.
        </h2>
        <p className="section-lead">
          No es otro rastreador con skin oscuro. Es el cierre del ciclo dato → viaje →
          informe → alerta — la misma base alimenta mapa, analítica e IA.
        </p>
      </motion.div>

      <div className="features__grid">
        {features.map((f, i) => (
          <motion.article
            key={f.title}
            className="feature-card glass"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
          >
            <span className="feature-card__tag mono">{f.tag}</span>
            <h3 className="feature-card__title">{f.title}</h3>
            <p className="feature-card__desc">{f.desc}</p>
            <div className="feature-card__metric">
              <span className="feature-card__value mono">{f.metric}</span>
              <span className="feature-card__label">{f.metricLabel}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
