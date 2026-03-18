function Tarea({ texto, onCompletar, onEliminar, completada }) {
  return (
    <div className={`tarea ${completada ? 'completada' : ''}`}>

      <button 
        className="check" 
        onClick={onCompletar}
        aria-label="Completar tarea"
      >
        {completada ? "✔" : ""}
      </button>

      <div className="contenido">
        <p title={texto}>{texto}</p>
        <span className="estado">
          {completada ? "Completada" : "Pendiente"}
        </span>
      </div>

      <button 
        className="delete" 
        onClick={onEliminar}
        aria-label="Eliminar tarea"
      >
        ✖
      </button>

    </div>
  );
}

export default Tarea;