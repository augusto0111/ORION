const cases = [
  { sector: "Minería", detail: "Escolta en faena · cumplimiento ante mandante" },
  { sector: "Logística", detail: "Multi-flota · trazabilidad por viaje" },
  { sector: "Operaciones", detail: "Turnos 24/7 · auditoría sin fricción" },
];

export function UseCases() {
  return (
    <section className="use-cases" aria-label="Sectores objetivo">
      <p className="use-cases__label mono">Diseñado para</p>
      <div className="use-cases__grid">
        {cases.map((c) => (
          <div key={c.sector} className="use-cases__item glass">
            <span className="use-cases__sector">{c.sector}</span>
            <span className="use-cases__detail">{c.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
