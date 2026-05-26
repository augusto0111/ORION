export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <span className="brand-mark">
          Synec<span className="brand-mark__accent">T</span>
        </span>
        <span className="footer__tag mono">Orion Fleet Control</span>
        <p className="footer__brand-desc">
          Orion Fleet Control es la plataforma de SynecT para seguimiento,
          auditoría e inteligencia de flotas de misión crítica.
        </p>
      </div>

      <div className="footer__contact">
        <p className="footer__contact-label mono">Contacto</p>
        <a href="mailto:contacto@synect.cl" className="footer__contact-link">
          contacto@synect.cl
        </a>
      </div>

      <nav className="footer__nav" aria-label="Pie">
        <a href="#demo">Demo</a>
        <a href="#plataforma">Plataforma</a>
        <a href="#inteligencia">Inteligencia</a>
        <a href="#hardware">Hardware</a>
        <a href="#contacto">Contacto</a>
      </nav>

      <p className="footer__legal mono">
        © 2026 SynecT · Argentina · Todos los derechos reservados
      </p>
    </footer>
  );
}
