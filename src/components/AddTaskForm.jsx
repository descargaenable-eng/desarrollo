import { useState } from 'react';

export function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // evita que la página se recargue
    if (!title.trim()) return; // validación: no se permiten nombres vacíos
    onAdd(title.trim());
    setTitle('');
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label htmlFor="new-task" className="sr-only">Nueva tarea</label>
      <input
        id="new-task"
        type="text"
        placeholder="Escribe el nombre de una nueva tarea..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit" className="btn-primary">+ Agregar tarea</button>
    </form>
  );
}
