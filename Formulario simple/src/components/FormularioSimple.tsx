import { useState } from "react";
import type { FormEvent } from "react";

/* Componente encargado de mostrar y procesar el formulario. */
function FormularioSimple() {
  /* Guarda el valor actual escrito en el input. */
  const [nombre, setNombre] =
    useState<string>("");

  /* Guarda el nombre una vez enviado el formulario. */
  const [usuario, setUsuario] =
    useState<string>("");

  /* Guarda mensajes visuales de error. */
  const [mensaje, setMensaje] =
    useState<string>("");

  /* Guarda si el mensaje de bienvenida está destacado. */
  const [destacado, setDestacado] =
    useState<boolean>(false);

  /* Procesa el envío del formulario. */
  function manejarEnvio(
    evento: FormEvent<HTMLFormElement>
  ) {
    /* Evita que la página se recargue. */
    evento.preventDefault();

    /* Verifica que el usuario haya escrito un nombre. */
    if (nombre.trim() === "") {
      setMensaje(
        "Ingresá tu nombre antes de continuar."
      );

      setUsuario("");

      return;
    }

    /* Guarda el nombre ingresado. */
    setUsuario(nombre.trim());

    /* Limpia el input después de enviarlo. */
    setNombre("");

    /* Limpia mensajes anteriores. */
    setMensaje("");

    /* Reinicia el destacado. */
    setDestacado(false);
  }

  /* Cambia el destacado con doble click. */
  function cambiarDestacado() {
    setDestacado(
      (estadoActual) => !estadoActual
    );
  }

  return (
    <section className="formulario-card">

      {/* Encabezado interno del formulario. */}
      <div className="formulario-titulo">
        <span className="icono-formulario">
          👤
        </span>

        <div>
          <h2>
            Ingresá tu nombre
          </h2>

          <p>
            Completá el campo para recibir
            un mensaje de bienvenida.
          </p>
        </div>
      </div>

      {/* Formulario principal. */}
      <form
        className="formulario"
        onSubmit={manejarEnvio}
      >
        <label htmlFor="nombre">
          Nombre
        </label>

        <input
          id="nombre"
          type="text"
          value={nombre}
          placeholder="Ej: Santiago"
          onChange={(evento) => {
            /* Guarda cada cambio realizado en el input. */
            setNombre(
              evento.target.value
            );

            /* Borra el error mientras el usuario escribe. */
            setMensaje("");
          }}
        />

        {/* Muestra cuantos caracteres se escribieron. */}
        <small className="contador-caracteres">
          {nombre.length} caracteres
        </small>

        <button
          className="boton-enviar"
          type="submit"
        >
          Enviar formulario
        </button>
      </form>

      {/* Mensaje personalizado de error. */}
      {mensaje && (
        <div className="mensaje-error">
          <span>⚠️</span>

          <div>
            <strong>
              No se pudo enviar
            </strong>

            <p>
              {mensaje}
            </p>
          </div>
        </div>
      )}

      {/* 
        La bienvenida aparece solamente
        cuando existe un usuario válido.
      */}
      {usuario && (
        <div
          className={
            destacado
              ? "bienvenida destacada"
              : "bienvenida"
          }
          onDoubleClick={
            cambiarDestacado
          }
          title="Doble click para destacar"
        >
          <span className="bienvenida-icono">
            👋
          </span>

          <h3>
            ¡Bienvenido, {usuario}!
          </h3>

          <p>
            El formulario se envió
            correctamente.
          </p>

          <small>
            Hacé doble click sobre este
            mensaje para destacarlo.
          </small>
        </div>
      )}

    </section>
  );
}

export default FormularioSimple;