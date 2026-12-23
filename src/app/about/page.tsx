export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 pt-24 pb-16 space-y-6 text-white/80">
      <h1 className="text-3xl font-bold font-display text-white">Acerca de Eclipse</h1>
      <p>Recurso educativo sobre la Luna para estudiantes y docentes de 7.º grado en Cuba, con lecciones, simulaciones, actividades y evaluaciones. El progreso se guarda solo en este dispositivo.</p>
      <section id="fuentes">
        <h2 className="text-xl font-semibold text-white mb-2">Fuentes y criterios</h2>
        <p>Cada lección indica sus fuentes. Se distinguen hechos, hipótesis y creencias culturales.</p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-white mb-2">Limitaciones</h2>
        <p>Las simulaciones no están a escala. El recurso complementa la clase y no sustituye al docente. Su efecto en el aprendizaje debe comprobarse mediante un pilotaje.</p>
      </section>
    </main>
  );
}
