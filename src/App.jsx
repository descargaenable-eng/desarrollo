import { TasksPage } from './pages/TasksPage';
import './App.css';

export default function App() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="container">
          <h1>Gestor de Tareas</h1>
          <p>React + Vite + JSONPlaceholder</p>
        </div>
      </header>

      <main className="app-main">
        <TasksPage />
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>Desarrollo de Aplicaciones Web y Sistemas Operativos</p>
        </div>
      </footer>
    </div>
  );
}
