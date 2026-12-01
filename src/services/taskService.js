// Servicio: aquí viven los datos de las tareas.
// Las tareas se guardan en el navegador (localStorage), así lo que creas,
// renombras o eliminas se queda guardado aunque recargues la página.
const STORAGE_KEY = 'gestor-tareas';
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// Pequeña espera para simular una operación asíncrona (y ver el "cargando").
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Lee las tareas guardadas. La primera vez devuelve una lista vacía.
export async function loadTasks() {
  await wait(400);
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

// Guarda la lista completa de tareas.
export async function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Opcional: trae tareas de ejemplo desde la API pública (fetch + async/await).
export async function fetchSampleTasks() {
  const response = await fetch(`${API_URL}?_limit=10`);
  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}: no se pudieron cargar las tareas de ejemplo.`);
  }
  const data = await response.json();
  // La API solo trae completed true/false; lo convertimos a nuestros estados.
  return data.map((todo, index) => ({
    id: Date.now() + index,
    title: todo.title,
    status: todo.completed ? 'completada' : index % 3 === 0 ? 'en-progreso' : 'pendiente',
  }));
}
