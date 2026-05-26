import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { useActiveSection } from "../hooks/useActiveSection";

const links = [
  { href: "#demo", label: "Demo", id: "demo" },
  { href: "#plataforma", label: "Plataforma", id: "plataforma" },
  { href: "#inteligencia", label: "Inteligencia", id: "inteligencia" },
  { href: "#hardware", label: "Hardware", id: "hardware" },
  { href: "#vertical", label: "Minería", id: "vertical" },
  { href: "#contacto", label: "Contacto", id: "contacto" },
];

export function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <>
      <div className="nav-shell">
        <motion.header
          className="nav glass"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
        <a href="#" className="nav__brand" onClick={close}>
          <span className="brand-mark">
            Synec<span className="brand-mark__accent">T</span>
          </span>
          <span className="nav__tagline mono">Orion Fleet Control</span>
        </a>

        <nav className="nav__links" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`nav__link${active === l.id ? " nav__link--active" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#contacto" className="btn-primary nav__btn-sm nav__cta-compact">
            Demo
          </a>
          <a href="#contacto" className="btn-ghost nav__btn-sm nav__btn-desktop">
            Acceso
          </a>
          <a href="#contacto" className="btn-primary nav__btn-sm nav__btn-desktop">
            Solicitar demo
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-drawer"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav__toggle-bar" aria-hidden />
            <span className="nav__toggle-bar" aria-hidden />
            <span className="nav__toggle-bar" aria-hidden />
          </button>
        </div>
        </motion.header>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="nav__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              aria-hidden
            />
            <motion.nav
              id="nav-drawer"
              className="nav__drawer glass"
              aria-label="Menú móvil"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="nav__drawer-head">
                <span className="brand-mark">
                  Synec<span className="brand-mark__accent">T</span>
                </span>
                <button
                  type="button"
                  className="nav__drawer-close"
                  onClick={close}
                  aria-label="Cerrar menú"
                >
                  ✕
                </button>
              </div>
              <ul className="nav__drawer-links">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className={`nav__drawer-link${active === l.id ? " nav__drawer-link--active" : ""}`}
                      onClick={close}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="nav__drawer-cta">
                <a href="#contacto" className="btn-primary" onClick={close}>
                  Solicitar demo
                </a>
                <a href="#contacto" className="btn-ghost" onClick={close}>
                  Acceso clientes
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
