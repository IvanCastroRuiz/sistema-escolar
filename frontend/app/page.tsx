const stackItems = ["NestJS", "Next.js", "PostgreSQL", "Prisma"];

export default function Home() {
  return (
    <main className="shell">
      <section className="statusPanel" aria-labelledby="home-title">
        <p className="eyebrow">Base administrativa</p>
        <h1 id="home-title">Sistema Escolar</h1>
        <p className="status">Proyecto inicializado correctamente</p>

        <ul className="stackList" aria-label="Stack técnico inicial">
          {stackItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="nextPhase">Siguiente fase: autenticación</p>
      </section>
    </main>
  );
}

