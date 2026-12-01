import { useEffect, useState } from 'react';
import { fetchTasks, updateTaskStatus, createTask, updateTaskTitle, deleteTask } from '../services/taskService';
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
  const [actionError, setActionError] = useState('');

  // Estados de los filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      setTasks(await fetchTasks());
    } catch (err) {
      setError(err.message || 'Ocurrió un error al cargar las tareas.');
    } finally {
      setLoading(false);
    }
  };

  // Ciclo de vida: se carga la lista una sola vez al montar el componente.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadTasks();
  }, []);

  // Cambia el estado en la UI al instante y luego avisa a la API.
  const handleChangeStatus = async (id, newStatus) => {
    const previous = tasks;
    setActionError('');
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
    try {
      await updateTaskStatus(id, newStatus);
    } catch (err) {
      setTasks(previous); // si falla, se devuelve al estado anterior
      setActionError(err.message);
    }
  };

  // Crea una tarea nueva: aparece arriba de la lista y se envía a la API.
  const handleAdd = async (title) => {
    const previous = tasks;
    setActionError('');
    const newTask = { id: Date.now(), title, status: 'pendiente' };
    setTasks([newTask, ...tasks]);
    try {
      await createTask(title);
    } catch (err) {
      setTasks(previous);
      setActionError(err.message);
    }
  };

  // Cambia el nombre de una tarea.
  const handleRename = async (id, title) => {
    const previous = tasks;
    setActionError('');
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title } : t)));
    try {
      await updateTaskTitle(id, title);
    } catch (err) {
      setTasks(previous);
      setActionError(err.message);
    }
  };

  // Elimina una tarea (pide confirmación antes).
  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que quieres eliminar esta tarea?')) return;
    const previous = tasks;
    setActionError('');
    setTasks(tasks.filter((t) => t.id !== id));
    try {
      await deleteTask(id);
    } catch (err) {
      setTasks(previous);
      setActionError(err.message);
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

      {!loading && error && <StatusMessage type="error" message={error} onRetry={loadTasks} />}

      {!loading && !error && tasks.length === 0 && (
        <StatusMessage type="empty" message="No hay tareas disponibles." onRetry={loadTasks} />
      )}

      {!loading && !error && tasks.length > 0 && (
        <>
          <TaskCounters tasks={tasks} />
          <AddTaskForm onAdd={handleAdd} />
          <TaskFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            onRefresh={loadTasks}
          />

          {actionError && <p className="action-error" role="alert">{actionError}</p>}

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
    </div>
  );
}
