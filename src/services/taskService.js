// Servicio: aquí vive todo el consumo asíncrono de la API (JSONPlaceholder).
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// JSONPlaceholder devuelve los títulos en latín (texto de relleno),
// así que los reemplazamos por estos títulos en español.
// La posición en la lista corresponde al id de la tarea (1 a 20).
const TITULOS_ES = [
  'Definir los requisitos del proyecto',
  'Diseñar el boceto de la interfaz',
  'Crear el repositorio en GitHub',
  'Configurar el entorno de desarrollo',
  'Maquetar la pantalla principal',
  'Crear el componente de tarjeta de tarea',
  'Crear las columnas del tablero kanban',
  'Conectar la aplicación con la API',
  'Mostrar un indicador de carga',
  'Manejar los errores de las peticiones',
  'Agregar el formulario de nueva tarea',
  'Validar los campos del formulario',
  'Permitir editar el nombre de una tarea',
  'Permitir eliminar tareas',
  'Cambiar el estado de las tareas',
  'Ajustar el diseño para celulares',
  'Probar la aplicación en el navegador',
  'Corregir los errores encontrados',
  'Redactar la documentación del proyecto',
  'Preparar la sustentación',
];

// Convierte cada tarea de la API (JSON) al formato que usa nuestra interfaz.
// La API solo trae completed true/false, así que repartimos las pendientes
// entre "pendiente" y "en progreso" para tener 3 estados tipo kanban.
function mapTask(todo, index) {
  let status = 'completada';
  if (!todo.completed) status = index % 3 === 0 ? 'en-progreso' : 'pendiente';

  // Si no hay traducción para ese id, se usa un nombre genérico en español.
  const title = TITULOS_ES[todo.id - 1] ?? `Tarea ${todo.id}`;

  return { id: todo.id, title, status };
}

// GET: carga las tareas con async/await.
export async function fetchTasks() {
  const response = await fetch(`${API_URL}?_limit=${TITULOS_ES.length}`);
  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}: no se pudieron cargar las tareas.`);
  }
  const data = await response.json();
  return data.map(mapTask);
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

// ---- Almacenamiento local (localStorage) ----
const STORAGE_KEY = 'tasks';

// Carga las tareas guardadas en el navegador (lista vacía si no hay ninguna).
export async function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    throw new Error('No se pudieron leer las tareas guardadas.');
  }
}

// Guarda la lista completa de tareas en el navegador.
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Trae tareas de ejemplo desde la API.
export const fetchSampleTasks = fetchTasks;
