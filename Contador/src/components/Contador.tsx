import { useState } from "react";

/* Componente encargado de controlar y mostrar el contador. */
function Contador() {
  /* Guarda el valor actual del contador. */
  const [contador, setContador] =
    useState<number>(0);

  /* Incrementa el contador en una unidad. */
  function incrementar() {
    setContador(
      (valorActual) => valorActual + 1
    );
  }

  /* Disminuye el contador en una unidad. */
  function decrementar() {
    setContador(
      (valorActual) => valorActual - 1
    );
  }

  /* Reinicia el contador a cero. */
  function reiniciar() {
    setContador(0);
  }

  /* Devuelve la clase según el valor del contador. */
  function obtenerClaseNumero() {
    if (contador > 0) {
      return "numero positivo";
    }

    if (contador < 0) {
      return "numero negativo";
    }

    return "numero";
  }

  return (
    <section className="contador-card">

      {/* Texto informativo. */}
      <p className="etiqueta-contador">
        Valor actual
      </p>

      {/*
        El número también permite reiniciar
        mediante doble click.
      */}
      <div
        className={obtenerClaseNumero()}
        onDoubleClick={reiniciar}
        title="Doble click para reiniciar"
      >
        {contador}
      </div>

      {/* Botones principales del contador. */}
      <div className="botones-contador">

        <button
          className="boton-disminuir"
          onClick={decrementar}
        >
          − Disminuir
        </button>

        <button
          className="boton-reiniciar"
          onClick={reiniciar}
        >
          Reiniciar
        </button>

        <button
          className="boton-incrementar"
          onClick={incrementar}
        >
          + Incrementar
        </button>

      </div>

      {/* Ayuda para el evento doble click. */}
      <small className="ayuda">
        También podés hacer doble click sobre el número
        para volver a cero.
      </small>

    </section>
  );
}

export default Contador;