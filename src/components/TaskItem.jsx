const LABELS = { pendiente: 'Pendiente', 'en-progreso': 'En progreso', completada: 'Completada' };

export function TaskItem({ task, onChangeStatus }) {
  return (
    <li className={`task-item task-${task.status}`}>
      <div className="task-info">
        <span className={`badge badge-${task.status}`}>{LABELS[task.status]}</span>
        <p className="task-title">{task.title}</p>
      </div>

      <label className="task-select">
        <span className="sr-only">Cambiar estado de {task.title}</span>
        <select value={task.status} onChange={(e) => onChangeStatus(task.id, e.target.value)}>
          <option value="pendiente">Pendiente</option>
          <option value="en-progreso">En progreso</option>
          <option value="completada">Completada</option>
        </select>
      </label>
    </li>
  );
}
