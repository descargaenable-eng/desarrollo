export function TaskCounters({ tasks }) {
  const count = (status) => tasks.filter((t) => t.status === status).length;

  return (
    <section className="counters" aria-label="Contadores de tareas">
      <div className="counter"><strong>{tasks.length}</strong><span>Total</span></div>
      <div className="counter"><strong>{count('pendiente')}</strong><span>Pendientes</span></div>
      <div className="counter"><strong>{count('en-progreso')}</strong><span>En progreso</span></div>
      <div className="counter"><strong>{count('completada')}</strong><span>Completadas</span></div>
    </section>
  );
}
