import { lessons } from '@/data/lessons';

const plan = [
  'Inicio (5 min): una pregunta para pensar; registrar las ideas previas.',
  'Desarrollo (20 a 25 min): lectura guiada, simulador o modelo con linterna y pelotas.',
  'Cierre (10 min): evaluación y explicación oral de los errores.',
];
const rubric = [
  ['Explica el fenómeno', 'Con causa y modelo correctos', 'Correcto, pero incompleto', 'Confunde las causas'],
  ['Usa evidencia', 'Cita datos propios', 'Menciona datos sin relacionarlos', 'Solo opina'],
  ['Registra y comunica', 'Ordenado y claro', 'Con algunas omisiones', 'Difícil de entender'],
];

export default function TeacherPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 pt-24 pb-16 space-y-8 text-white/80">
      <h1 className="text-3xl font-bold font-display text-white">Guía docente</h1>
      <p>Propuesta de apoyo; ajústela al programa vigente y al diagnóstico de su grupo. Las lecciones extensas pueden requerir dos turnos.</p>
      <section>
        <h2 className="text-xl font-semibold text-white mb-2">Estructura de una clase</h2>
        <ul className="list-disc pl-5">{plan.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="mt-2">Sin computadoras suficientes: proyecte o use un equipo por grupo, dibuje los esquemas en la pizarra y responda la evaluación en el cuaderno.</p>
        <p className="mt-2">Atención a la diversidad: lectura en parejas, respuestas orales o dibujadas y, para quien avance más, una pregunta de indagación adicional.</p>
        <p className="mt-2"><strong>Seguridad:</strong> nunca mirar al Sol sin filtros homologados (ISO 12312-2) o método de proyección.</p>
      </section>
      <section className="overflow-x-auto">
        <h2 className="text-xl font-semibold text-white mb-2">Rúbrica para las actividades</h2>
        <table className="w-full text-sm text-left">
          <thead><tr>{['Criterio', 'Logrado', 'En proceso', 'Necesita apoyo'].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
          <tbody>{rubric.map((r) => <tr key={r[0]} className="border-t border-white/10">{r.map((c) => <td key={c} className="p-2">{c}</td>)}</tr>)}</tbody>
        </table>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">Por lección: objetivos y clave de respuestas</h2>
        {lessons.map((l) => (
          <details key={l.id} className="glass-card p-4">
            <summary className="cursor-pointer text-white">{l.title} ({l.duration} min)</summary>
            <h3 className="mt-3 font-semibold">Objetivos</h3>
            <ul className="list-disc pl-5">{l.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
            <h3 className="mt-3 font-semibold">Clave</h3>
            <ol className="list-decimal pl-5">
              {l.quiz.questions.map((q) => <li key={q.id}>{q.question} <strong>{q.options[q.correct]}</strong></li>)}
            </ol>
          </details>
        ))}
      </section>
      <section>
        <h2 className="text-xl font-semibold text-white mb-2">Pilotaje para medir el impacto</h2>
        <ol className="list-decimal pl-5">
          <li>Aplique la misma prueba corta antes y después de usar el recurso.</li>
          <li>Si es posible, compare con un grupo que estudie el tema sin él.</li>
          <li>Anote participación, dificultades y opiniones de estudiantes y docentes.</li>
          <li>Informe todos los resultados, sin nombres de estudiantes.</li>
        </ol>
      </section>
    </main>
  );
}
