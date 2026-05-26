const items = [
  "Mapa en vivo",
  "Telemetría CAN bus",
  "Viajes forenses",
  "Caja negra operativa",
  "Insights deterministas",
  "Asistente con datos reales",
  "Escolta minera",
  "Hardware propio",
];

export function Marquee() {
  const row = [...items, ...items];

  return (
    <section className="marquee" aria-label="Capacidades">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="marquee__item mono">
            {item}
            <span className="marquee__sep" aria-hidden>
              ◆
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
