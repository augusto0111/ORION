import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function Intelligence() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="inteligencia" className="intel" ref={ref}>
      <div className="intel__glow" aria-hidden />
      <motion.div
        className="intel__copy"
        initial={{ opacity: 0, x: -32 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="section-tag">Inteligencia operativa</p>
        <h2 className="section-title">
          El supervisor
          <br />
          <span className="text-accent">amplificado.</span>
        </h2>
        <p className="section-lead">
          Dos capas que no compiten: un radar de insights en cada pantalla y un
          asistente para la pregunta que el radar no anticipó — siempre sobre la
          misma verdad de datos.
        </p>
        <ul className="intel__list">
          <li>
            <strong className="mono">Alertas automáticas</strong> — Reglas y
            consultas deterministas. Severidad, números concretos, enlaces a acción.
            Sin depender de IA en cada carga.
          </li>
          <li>
            <strong className="mono">Asistente operativo</strong> — Lenguaje natural
            con herramientas sobre la base. El modelo ordena y explica; no inventa
            odómetros ni rankings.
          </li>
        </ul>
      </motion.div>

      <motion.div
        className="intel__panel glass"
        initial={{ opacity: 0, x: 32 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        <div className="chat-sim">
          <div className="chat-sim__header">
            <span className="chat-sim__fab" aria-hidden>✦</span>
            <span>Asistente de flota</span>
            <span className="chat-sim__badge mono">LIVE</span>
          </div>
          <div className="chat-sim__messages">
            <div className="chat-sim__msg chat-sim__msg--user">
              ¿Qué unidad tuvo el mayor exceso contextual ayer en el corredor minero?
            </div>
            <div className="chat-sim__msg chat-sim__msg--ai">
              <span className="chat-sim__tool mono">Consulta · fleet_analytics</span>
              La unidad <strong>HILUX-07</strong> registró 3 eventos por encima del umbral
              compensado por pendiente (+12% vs baseline del sector). Score del viaje:{" "}
              <span className="mono">68</span>. Ver evidencia en /trips/8842.
            </div>
          </div>
          <div className="chat-sim__chips">
            {["Mis vehículos", "Top alertas", "Consumo semanal"].map((c) => (
              <span key={c} className="chat-sim__chip mono">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="insight-cards">
          {[
            { sev: "warn", title: "Velocidad contextual", body: "2 unidades en sector B-12 sobre umbral DEM." },
            { sev: "good", title: "Eficiencia", body: "Flota escolta -4.2% L/100km vs semana anterior." },
            { sev: "bad", title: "Caja negra", body: "Frenada severa CNV-02 · 14:32 · evidencia lista." },
          ].map((card) => (
            <div key={card.title} className={`insight-card insight-card--${card.sev} glass`}>
              <span className={`insight-card__dot insight-card__dot--${card.sev}`} />
              <div>
                <p className="insight-card__title">{card.title}</p>
                <p className="insight-card__body">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
