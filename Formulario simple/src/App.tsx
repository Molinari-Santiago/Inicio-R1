import { useState } from "react";
import FormularioSimple from "./components/FormularioSimple";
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

        {/* Encabezado principal del proyecto. */}
        <header className="encabezado">
          <div>
            <span className="fecha">
              {fecha}
            </span>

            <h1>
              Formulario simple
            </h1>

            <p>
              React + TypeScript + useState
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
        <FormularioSimple />

      </main>
    </div>
  );
}

export default App;