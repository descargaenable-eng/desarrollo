export function TaskFilters({ searchTerm, onSearchChange, statusFilter, onStatusChange, onRefresh }) {
  return (
    <section className="filter-bar" aria-label="Búsqueda y filtros de tareas">
      <div className="filter-group">
        <label htmlFor="task-search">Buscar tarea</label>
        <input
          id="task-search"
          type="search"
          placeholder="Escribe una palabra..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter">Filtrar por estado</label>
        <select id="status-filter" value={statusFilter} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="all">Todos</option>
          <option value="pendiente">Pendiente</option>
          <option value="en-progreso">En progreso</option>
          <option value="completada">Completada</option>
        </select>
      </div>

      <div className="filter-group">
        <button type="button" className="btn-primary btn-full" onClick={onRefresh}>
          ↻ Recargar tareas
        </button>
      </div>
    </section>
  );
}
