import { useState } from "react";
import "./App.css";

/* Define los estilos disponibles para la tarjeta. */
type Estilo = "clasico" | "neon" | "pastel";

function App() {
  /* Guarda el estado del modo día/noche. */
  const [modoOscuro, setModoOscuro] =
    useState<boolean>(false);

  /* Guarda el estilo actual de la tarjeta. */
  const [estilo, setEstilo] =
    useState<Estilo>("clasico");

  /* Obtiene la fecha actual en formato día/mes/año. */
  const fecha = new Intl.DateTimeFormat(
    "es-AR",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }
  ).format(new Date());

  /*
    Cambia al siguiente estilo cuando
    se hace doble click sobre la tarjeta.
  */
  function cambiarEstiloDobleClick() {
    if (estilo === "clasico") {
      setEstilo("neon");
    } else if (estilo === "neon") {
      setEstilo("pastel");
    } else {
      setEstilo("clasico");
    }
  }

  /*
    Cambia entre el modo día
    y el modo noche.
  */
  function cambiarTema() {
    setModoOscuro(
      (modoActual) => !modoActual
    );
  }

  return (
    <div
      className={
        modoOscuro ? "app oscuro" : "app"
      }
    >
      <main className="contenedor">

        {/* Encabezado principal. */}
        <header>
          <div>
            <span>{fecha}</span>

            <h1>Ejercicio 1</h1>
          </div>

          <button onClick={cambiarTema}>
            {modoOscuro
              ? "☀️ Modo día"
              : "🌙 Modo noche"}
          </button>
        </header>

        {/* Tarjeta principal de Hola Mundo. */}
        <section
          className={`hola-card ${estilo}`}
          onDoubleClick={
            cambiarEstiloDobleClick
          }
        >
          <h2>¡Hola, mundo!</h2>

          <p>
            Mi primer componente utilizando
            React + TypeScript.
          </p>

          <small>
            Hacé doble click sobre la tarjeta
            para cambiar el estilo.
          </small>
        </section>

        {/* Botones para seleccionar manualmente un estilo. */}
        <div className="estilos">

          <button
            onClick={() =>
              setEstilo("clasico")
            }
          >
            Clásico
          </button>

          <button
            onClick={() =>
              setEstilo("neon")
            }
          >
            Neón
          </button>

          <button
            onClick={() =>
              setEstilo("pastel")
            }
          >
            Pastel
          </button>

        </div>
      </main>
    </div>
  );
}

export default App;