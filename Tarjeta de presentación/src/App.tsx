import { useState } from "react";
import TarjetaPresentacion from "./components/TarjetaPresentacion";
import "./App.css";

function App() {
  /* Guarda el estado del modo día/noche. */
  const [modoOscuro, setModoOscuro] =
    useState<boolean>(false);

  /* Guarda si la tarjeta está destacada. */
  const [destacado, setDestacado] =
    useState<boolean>(false);

  /*
    URL de la API de DiceBear.
    El seed permite obtener siempre el mismo avatar.
  */
  const imagenApi =
    "https://api.dicebear.com/10.x/dylan/svg?seed=Santiago%20Molinari";

  /* Obtiene la fecha actual en formato día/mes/año. */
  const fecha = new Intl.DateTimeFormat(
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

  /* Activa o desactiva el destacado de la tarjeta. */
  function cambiarDestacado() {
    setDestacado(
      (estadoActual) => !estadoActual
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
        <header className="encabezado">
          <div>
            <span className="fecha">
              {fecha}
            </span>

            <h1>
              Tarjeta de presentación
            </h1>

            <p>
              React + TypeScript + Props
            </p>
          </div>

          {/* Cambia entre modo día y noche. */}
          <button
            className="boton-tema"
            onClick={cambiarTema}
          >
            {modoOscuro
              ? "☀️ Modo día"
              : "🌙 Modo noche"}
          </button>
        </header>

        {/* Contenido principal de la página. */}
        <section className="contenido">

          {/*
            Envía los datos al componente mediante props.
            La imagen proviene de una API externa.
          */}
          <TarjetaPresentacion
            nombre="Santiago"
            apellido="Molinari"
            profesion="Estudiante de Informática"
            imagen={imagenApi}
            destacado={destacado}
            onDestacar={cambiarDestacado}
          />

          {/* También permite destacar con un click. */}
          <button
            className="boton-destacar"
            onClick={cambiarDestacado}
          >
            {destacado
              ? "Quitar destacado"
              : "Destacar tarjeta"}
          </button>

        </section>
      </main>
    </div>
  );
}

export default App;