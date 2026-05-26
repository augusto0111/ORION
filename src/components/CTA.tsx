import { motion, useInView } from "framer-motion";
import { FormEvent, useRef, useState } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);
    const mail = String(data.get("email") ?? "").trim();

    if (!mail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      setStatus("error");
      return;
    }

    // Simula envío — conectar a CRM/API cuando esté disponible
    await new Promise((r) => setTimeout(r, 600));
    setEmail("");
    form.reset();
    setStatus("success");
  };

  return (
    <section id="contacto" className="cta" ref={ref}>
      <motion.div
        className="cta__inner glass"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.7 }}
      >
        <p className="section-tag">Próximo paso</p>
        <h2 className="cta__title">
          La telemetría democratiza la visibilidad.
          <br />
          <span className="text-accent">SynecT democratiza la acción.</span>
        </h2>
        <p className="cta__lead">
          Agenda una demo de Orion Fleet Control. Te mostramos mapa en vivo, analítica
          y capa de inteligencia sobre datos reales — no slides genéricos.
        </p>

        {status === "success" ? (
          <div className="cta__success" role="status">
            <span className="cta__success-icon" aria-hidden>✓</span>
            <p className="cta__success-title">Solicitud registrada</p>
            <p className="cta__success-text">
              Te contactaremos en 24–48 h hábiles. Si prefieres escribirnos
              directamente:{" "}
              <a href="mailto:contacto@synect.cl">contacto@synect.cl</a>
            </p>
            <button
              type="button"
              className="btn-ghost cta__success-reset"
              onClick={() => setStatus("idle")}
            >
              Enviar otra solicitud
            </button>
          </div>
        ) : (
          <form className="cta__form" onSubmit={handleSubmit} noValidate>
            <div className="cta__fields">
              <input
                type="text"
                name="name"
                placeholder="Tu nombre"
                className="cta__input"
                aria-label="Nombre"
                autoComplete="name"
              />
              <input
                type="email"
                name="email"
                placeholder="tu@empresa.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="cta__input mono"
                aria-label="Correo corporativo"
                autoComplete="email"
              />
              <input
                type="text"
                name="company"
                placeholder="Empresa (opcional)"
                className="cta__input"
                aria-label="Empresa"
                autoComplete="organization"
              />
            </div>
            <button
              type="submit"
              className="btn-primary cta__submit"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Enviando…" : "Solicitar demo"}
            </button>
            {status === "error" && (
              <p className="cta__error" role="alert">
                Revisa que el correo sea válido e intenta de nuevo.
              </p>
            )}
          </form>
        )}

        <p className="cta__fine mono">
          SynecT · Orion Fleet Control · Argentina · 2026
        </p>
      </motion.div>
    </section>
  );
}
