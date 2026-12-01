import { useState } from 'react';

const LABELS = { pendiente: 'Pendiente', 'en-progreso': 'En progreso', completada: 'Completada' };

export function TaskItem({ task, onChangeStatus, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const startEdit = () => {
    setDraft(task.title);
    setEditing(true);
  };

  const save = () => {
    if (draft.trim()) onRename(task.id, draft.trim());
    setEditing(false);
  };

  return (
    <li className={`task-item task-${task.status}`}>
      <div className="task-info">
        <span className={`badge badge-${task.status}`}>{LABELS[task.status]}</span>
        {editing ? (
          <div className="edit-row">
            <input
              className="edit-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && save()}
              aria-label="Nuevo nombre de la tarea"
              autoFocus
            />
            <button type="button" className="btn-primary" onClick={save}>Guardar</button>
            <button type="button" className="btn-secondary" onClick={() => setEditing(false)}>Cancelar</button>
          </div>
        ) : (
          <p className="task-title">{task.title}</p>
        )}
      </div>

      <div className="task-actions">
        {!editing && (
          <button type="button" className="btn-secondary" onClick={startEdit}>✏️ Renombrar</button>
        )}
        {!editing && (
          <button type="button" className="btn-danger" onClick={() => onDelete(task.id)}>🗑️ Eliminar</button>
        )}
        <label className="task-select">
          <span className="sr-only">Cambiar estado de {task.title}</span>
          <select value={task.status} onChange={(e) => onChangeStatus(task.id, e.target.value)}>
            <option value="pendiente">Pendiente</option>
            <option value="en-progreso">En progreso</option>
            <option value="completada">Completada</option>
          </select>
        </label>
      </div>
    </li>
  );
}
