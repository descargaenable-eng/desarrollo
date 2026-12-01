import { useEffect, useState } from 'react';
import { loadTasks, saveTasks, fetchSampleTasks } from '../services/taskService';
import { AddTaskForm } from '../components/AddTaskForm';
import { TaskFilters } from '../components/TaskFilters';
import { TaskCounters } from '../components/TaskCounters';
import { TaskItem } from '../components/TaskItem';
import { StatusMessage } from '../components/StatusMessage';

export function TasksPage() {
  // Estados de datos y de interfaz
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Estados de los filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setTasks(await loadTasks());
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cargar las tareas.');
    } finally {
      setLoading(false);
    }
  };

  // Ciclo de vida: se cargan las tareas guardadas una sola vez al abrir la página.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  // Actualiza la pantalla y guarda la nueva lista.
  const update = (newTasks) => {
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  const handleAdd = (title) => {
    update([{ id: Date.now(), title, status: 'pendiente' }, ...tasks]);
  };

  const handleRename = (id, title) => {
    update(tasks.map((t) => (t.id === id ? { ...t, title } : t)));
  };

  const handleChangeStatus = (id, status) => {
    update(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const handleDelete = (id) => {
    if (!window.confirm('¿Seguro que quieres eliminar esta tarea?')) return;
    update(tasks.filter((t) => t.id !== id));
  };

  // Trae tareas de ejemplo desde la API y las suma a la lista.
  const handleLoadSamples = async () => {
    setLoading(true);
    setError(null);
    try {
      update([...(await fetchSampleTasks()), ...tasks]);
    } catch (err) {
      setError(err.message || 'No se pudieron cargar las tareas de ejemplo.');
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase().trim());
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
  };

  return (
    <div className="container">
      {loading && <StatusMessage type="loading" message="Cargando tareas..." />}

      {!loading && error && <StatusMessage type="error" message={error} onRetry={load} />}

      {!loading && !error && (
        <>
          <AddTaskForm onAdd={handleAdd} />

          {tasks.length === 0 ? (
            <StatusMessage
              type="empty"
              message="No tienes tareas todavía. Escribe un nombre arriba para crear la primera."
              onRetry={handleLoadSamples}
              retryLabel="Cargar tareas de ejemplo (API)"
            />
          ) : (
            <>
              <TaskCounters tasks={tasks} />
              <TaskFilters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
              />

              {filteredTasks.length === 0 ? (
                <StatusMessage
                  type="empty"
                  message="No se encontraron tareas con esos filtros."
                  onRetry={resetFilters}
                  retryLabel="Limpiar filtros"
                />
              ) : (
                <ul className="task-list" aria-label="Lista de tareas">
                  {filteredTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onChangeStatus={handleChangeStatus}
                      onRename={handleRename}
                      onDelete={handleDelete}
                    />
                  ))}
                </ul>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
