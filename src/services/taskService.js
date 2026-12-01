// Servicio: aquí vive todo el consumo asíncrono de la API (JSONPlaceholder).
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// Convierte cada tarea de la API (JSON) al formato que usa nuestra interfaz.
// La API solo trae completed true/false, así que repartimos las pendientes
// entre "pendiente" y "en progreso" para tener 3 estados tipo kanban.
function mapTask(todo, index) {
  let status = 'completada';
  if (!todo.completed) status = index % 3 === 0 ? 'en-progreso' : 'pendiente';
  return { id: todo.id, title: todo.title, status };
}

// GET: carga las tareas con async/await.
export async function fetchTasks() {
  const response = await fetch(`${API_URL}?_limit=20`);
  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}: no se pudieron cargar las tareas.`);
  }
  const data = await response.json();
  return data.map(mapTask);
}

// PATCH: avisa a la API del cambio de estado (JSONPlaceholder lo simula).
export async function updateTaskStatus(id, status) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: status === 'completada' }),
  });
  if (!response.ok) {
    throw new Error('No se pudo actualizar la tarea en el servidor.');
  }
}

// POST: crea una tarea nueva (JSONPlaceholder responde pero no la guarda de verdad).
export async function createTask(title) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, completed: false }),
  });
  if (!response.ok) {
    throw new Error('No se pudo crear la tarea en el servidor.');
  }
}

// PATCH: cambia el nombre de una tarea.
export async function updateTaskTitle(id, title) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) {
    throw new Error('No se pudo renombrar la tarea en el servidor.');
  }
}

// DELETE: elimina una tarea (JSONPlaceholder lo simula).
export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!response.ok) {
    throw new Error('No se pudo eliminar la tarea en el servidor.');
  }
}
