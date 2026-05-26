import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pains = [
  "Fragmentación: mapa + planillas + WhatsApp",
  "Asimetría ante el mandante minero",
  "Posiciones sin contexto ni decisión",
  "Auditorías percibidas como injustas",
];

const answers = [
  "Una verdad operativa unificada",
  "Evidencia con timestamp y geometría",
  "Scoring por viaje, no por intuición",
  "Compensación topográfica y climática",
];

export function Vertical() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="vertical" className="vertical" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <p className="section-tag">Vertical · Minería & escolta</p>
        <h2 className="section-title">
          Donde la reputación
          <br />
          se mide en datos.
        </h2>
        <p className="section-lead">
          Flotas livianas en faenas exigentes: puna, frío, 4G irregular. SynecT está
          pensado para demostrar cumplimiento — no solo prometerlo.
        </p>
      </motion.div>

      <div className="vertical__compare">
        <motion.div
          className="vertical__col vertical__col--before glass"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <h3 className="vertical__col-title">Sin SynecT</h3>
          <ul>
            {pains.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          className="vertical__col vertical__col--after glass"
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          <h3 className="vertical__col-title vertical__col-title--accent">Con SynecT</h3>
          <ul>
            {answers.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        className="vertical__flow glass"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
      >
        <p className="mono vertical__flow-label">PIPELINE DE DATOS</p>
        <pre className="vertical__flow-code mono" aria-label="Flujo de integración">
{`[Hardware propio · CAN bus] ──▶ [Ingesta segura]
                              │
                              ▼
                    [SynecT · Orion Fleet Control]
                              │
         ┌────────────────────┼────────────────────┐
         ▼                    ▼                    ▼
    Mapa vivo           Viajes + BB           Insights + IA`}
        </pre>
      </motion.div>
    </section>
  );
}
