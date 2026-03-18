import './App.css';
import { useState } from 'react';
import Tarea from './Tarea';

function App() {

  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Llorar con la Llorona', completada: false },
    { id: 2, texto: 'Cortar cebolla', completada: false },
    { id: 3, texto: 'Estudiar React', completada: false },
  ]);

  const [mostrarModal, setMostrarModal] = useState(false);
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [busqueda, setBusqueda] = useState(''); 

  const completadas = tareas.filter(t => t.completada).length;

  const completarTarea = (id) => {
    setTareas(
      tareas.map(t =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(t => t.id !== id));
  };

  const agregarTarea = () => {
    if (nuevaTarea.trim() === '') return;

    setTareas([
      ...tareas,
      { id: Date.now(), texto: nuevaTarea, completada: false }
    ]);

    setNuevaTarea('');
    setMostrarModal(false);
  };

  const tareasFiltradas = tareas.filter(t =>
    t.texto.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>Mi Panel</h2>
        <p>Dashboard</p>
        <p>Tareas</p>
      </aside>

      <main className="main">

        <header className="header">
          <h1>Mis tareas</h1>
          <p>{completadas} de {tareas.length} completadas</p>
        </header>

        <div className="dashboard">

          <section className="lista">

            {}
            <input
              className="buscador"
              placeholder="Buscar tarea..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />

            {}
            {tareasFiltradas.length === 0 ? (
              <p>No hay resultados</p>
            ) : (
              tareasFiltradas.map(t => (
                <Tarea
                  key={t.id}
                  texto={t.texto}
                  completada={t.completada}
                  onCompletar={() => completarTarea(t.id)}
                  onEliminar={() => eliminarTarea(t.id)}
                />
              ))
            )}

          </section>

        </div>

      </main>

      <button 
        className="fab"
        onClick={() => setMostrarModal(true)}
      >
        +
      </button>

      {mostrarModal && (
        <div
          className="modal-overlay"
          onClick={() => setMostrarModal(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <h3>Nueva tarea</h3>

            <input
              placeholder="Escribe tu tarea"
              value={nuevaTarea}
              onChange={(e) => setNuevaTarea(e.target.value)}
            />

            <div className="modal-buttons">
              <button onClick={() => setMostrarModal(false)}>
                Cancelar
              </button>
              <button onClick={agregarTarea}>
                Añadir
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default App;