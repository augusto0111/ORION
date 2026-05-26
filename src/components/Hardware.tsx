import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const specs = [
  { label: "Conexión", value: "CAN bus nativo" },
  { label: "Telemetría", value: "Lectura directa del vehículo" },
  { label: "Grado", value: "Industrial · campo" },
  { label: "Plataforma", value: "SynecT integrada" },
];

export function Hardware() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="hardware" className="hardware" ref={ref}>
      <motion.div
        className="hardware__copy"
        initial={{ opacity: 0, x: -28 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75 }}
      >
        <p className="section-tag">Hardware propio</p>
        <h2 className="section-title">
          Del vehículo
          <br />
          <span className="text-accent">a la consola.</span>
        </h2>
        <p className="section-lead">
          Dispositivo SynecT de grado industrial: conecta por CAN bus, captura telemetría
          real del activo y alimenta la misma verdad operativa que ves en mapa, viajes e
          inteligencia — sin capas intermedias opacas.
        </p>
        <ul className="hardware__specs">
          {specs.map((s, i) => (
            <motion.li
              key={s.label}
              className="hardware__spec glass"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
            >
              <span className="hardware__spec-label mono">{s.label}</span>
              <span className="hardware__spec-value">{s.value}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        className="hardware__visual"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.15 }}
      >
        <div className="hardware__glow" aria-hidden />
        <div className="hardware__diagram glass">
          <p className="hardware__diagram-label mono">Flujo de datos</p>
          <div className="hardware__diagram-flow">
            <div className="hardware__diagram-node">
              <span className="hardware__diagram-icon mono">CAN</span>
              <span className="hardware__diagram-name">Bus vehicular</span>
            </div>
            <span className="hardware__diagram-arrow" aria-hidden>→</span>
            <div className="hardware__diagram-node hardware__diagram-node--accent">
              <span className="hardware__diagram-icon mono">ST</span>
              <span className="hardware__diagram-name">Dispositivo SynecT</span>
            </div>
            <span className="hardware__diagram-arrow" aria-hidden>→</span>
            <div className="hardware__diagram-node">
              <span className="hardware__diagram-icon mono">☁</span>
              <span className="hardware__diagram-name">Orion Fleet Control</span>
            </div>
          </div>
          <ul className="hardware__diagram-points">
            <li>Lectura directa del odómetro, RPM y eventos</li>
            <li>Identidad IMEI → VIN sin ambigüedad</li>
            <li>Transmisión segura · 4G resiliente</li>
          </ul>
        </div>
        <div className="hardware__badge glass mono">
          <span className="hardware__badge-dot" aria-hidden />
          CAN bus · hardware propio
        </div>
      </motion.div>
    </section>
  );
}

export function HeroHardware() {
  return (
    <div className="hero-hardware">
      <div className="hero-hardware__glow" aria-hidden />
      <motion.div
        className="hero-hardware__float"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="/hardware-tablet.png"
          alt="Terminal SynecT mostrando mapa en vivo y operación de flota"
          className="hero-hardware__img"
          width={720}
          height={560}
          fetchPriority="high"
        />
      </motion.div>
      <div className="hero-hardware__chips">
        <span className="hero-hardware__chip glass mono">CAN bus</span>
        <span className="hero-hardware__chip glass mono">Hardware propio</span>
        <span className="hero-hardware__chip glass mono hero-hardware__chip--live">
          <i aria-hidden />
          En vivo
        </span>
      </div>
    </div>
  );
}
