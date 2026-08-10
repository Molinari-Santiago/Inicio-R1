import { useState } from "react";
import ListaTareas from "./components/ListaTareas";
import "./App.css";

function App() {
  /* Guarda el estado del modo día/noche. */
  const [modoOscuro, setModoOscuro] =
    useState<boolean>(false);

  /* Obtiene la fecha actual en formato día/mes/año. */
  const fecha =
    new Intl.DateTimeFormat(
      "es-AR",
      {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }
    ).format(new Date());

  /* Cambia entre modo día y modo noche. */
  function cambiarTema() {
    setModoOscuro(
      (modoActual) => !modoActual
    );
  }

  return (
    <div
      className={
        modoOscuro
          ? "app oscuro"
          : "app"
      }
    >
      <main className="contenedor">

        {/* Encabezado principal. */}
        <header className="encabezado">
          <div>
            <span className="fecha">
              {fecha}
            </span>

            <h1>
              Lista de tareas
            </h1>

            <p>
              React + TypeScript + Arrays
            </p>
          </div>

          {/* Cambia el tema de la página. */}
          <button
            className="boton-tema"
            onClick={cambiarTema}
          >
            {modoOscuro
              ? "☀️ Modo día"
              : "🌙 Modo noche"}
          </button>
        </header>

        {/* Componente principal del ejercicio. */}
        <ListaTareas />

      </main>
    </div>
  );
}

export default App;