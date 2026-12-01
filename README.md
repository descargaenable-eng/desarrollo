# Gestor de Tareas (Caso 3)

Aplicación web con **React + Vite** que carga tareas desde la API pública **JSONPlaceholder**, permite buscarlas, filtrarlas por estado, cambiar su estado y ver contadores.

## Tecnologías
- React 19 (hooks `useState`, `useEffect`)
- Vite
- `fetch` con `async/await`
- JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos`)
- CSS (Grid, Flexbox, responsive)

## Estructura
- `src/services/taskService.js`: consumo asíncrono de la API (GET y PATCH).
- `src/pages/TasksPage.jsx`: página principal, estados (cargando/error/vacío/datos) y lógica de filtros.
- `src/components/TaskFilters.jsx`: búsqueda, filtro por estado y botón recargar.
- `src/components/TaskCounters.jsx`: contadores por estado.
- `src/components/TaskItem.jsx`: una tarea con selector de estado y edición de nombre.
- `src/components/AddTaskForm.jsx`: formulario para crear tareas nuevas.
- `src/components/StatusMessage.jsx`: mensajes de carga, error y vacío.

## Instalación y ejecución
```bash
npm install
npm run dev
```
Producción: `npm run build`.

## Funcionalidad
- Listado de tareas desde la API.
- Filtro por estado (pendiente, en progreso, completada) y búsqueda por texto.
- Cambio de estado de cada tarea (se refleja al instante y se envía a la API).
- Agregar tareas nuevas con un formulario (validación de nombre vacío).
- Renombrar tareas existentes con el botón Renombrar.
- Eliminar tareas con el botón Eliminar (pide confirmación).
- Las tareas se guardan en el navegador (localStorage): la lista empieza vacía y lo que crees, renombres o elimines se conserva al recargar.
- Botón opcional para cargar tareas de ejemplo desde JSONPlaceholder (fetch + async/await).
- Contadores por estado.
- Estados de interfaz: cargando, error (con reintentar), sin datos y datos cargados.
