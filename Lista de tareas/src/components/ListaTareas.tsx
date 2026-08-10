import { useState } from "react";
import type { FormEvent } from "react";
import type { Tarea } from "../types/tarea";

/* Componente encargado de administrar la lista de tareas. */
function ListaTareas() {
  /* Guarda todas las tareas dentro de un arreglo. */
  const [tareas, setTareas] =
    useState<Tarea[]>([]);

  /* Guarda el texto escrito en el input. */
  const [texto, setTexto] =
    useState<string>("");

  /* Guarda los mensajes visuales de la interfaz. */
  const [mensaje, setMensaje] =
    useState<string>("");

  /* Guarda el tipo de mensaje para cambiar su aspecto. */
  const [tipoMensaje, setTipoMensaje] =
    useState<"exito" | "error">("exito");

  /* Agrega una nueva tarea al arreglo. */
  function agregarTarea(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    /* Evita agregar tareas vacías. */
    if (texto.trim() === "") {
      setMensaje(
        "Escribí una tarea antes de agregarla."
      );

      setTipoMensaje("error");

      return;
    }

    /* Crea el nuevo objeto tarea. */
    const nuevaTarea: Tarea = {
      id: Date.now(),
      texto: texto.trim(),
      completada: false,
      importante: false,
    };

    /* Agrega la nueva tarea sin modificar el array anterior. */
    setTareas((tareasActuales) => [
      ...tareasActuales,
      nuevaTarea,
    ]);

    /* Limpia el input. */
    setTexto("");

    /* Muestra un mensaje personalizado. */
    setMensaje(
      "Tarea agregada correctamente."
    );

    setTipoMensaje("exito");
  }

  /* Cambia una tarea entre completada y pendiente. */
  function cambiarEstado(id: number) {
    setTareas((tareasActuales) =>
      tareasActuales.map((tarea) =>
        tarea.id === id
          ? {
              ...tarea,
              completada:
                !tarea.completada,
            }
          : tarea
      )
    );

    setMensaje("");
  }

  /*
    Al hacer doble click sobre una tarea
    se marca o desmarca como importante.
  */
  function cambiarImportancia(id: number) {
    setTareas((tareasActuales) =>
      tareasActuales.map((tarea) =>
        tarea.id === id
          ? {
              ...tarea,
              importante:
                !tarea.importante,
            }
          : tarea
      )
    );
  }

  /* Calcula cuántas tareas están completadas. */
  const completadas =
    tareas.filter(
      (tarea) => tarea.completada
    ).length;

  /* Calcula las tareas que todavía están pendientes. */
  const pendientes =
    tareas.length - completadas;

  return (
    <section className="tareas-card">

      {/* Formulario para agregar tareas. */}
      <form
        className="formulario-tarea"
        onSubmit={agregarTarea}
      >
        <label htmlFor="tarea">
          Nueva tarea
        </label>

        <div className="entrada-tarea">
          <input
            id="tarea"
            type="text"
            value={texto}
            placeholder="Ej: Estudiar React"
            onChange={(evento) => {
              setTexto(
                evento.target.value
              );

              setMensaje("");
            }}
          />

          <button type="submit">
            + Agregar tarea
          </button>
        </div>
      </form>

      {/* Mensaje personalizado de éxito o error. */}
      {mensaje && (
        <div
          className={`mensaje ${tipoMensaje}`}
        >
          {tipoMensaje === "exito"
            ? "✓"
            : "⚠"}{" "}
          {mensaje}
        </div>
      )}

      {/* Información general de las tareas. */}
      <div className="resumen-tareas">

        <div className="resumen-item">
          <span>Total</span>
          <strong>
            {tareas.length}
          </strong>
        </div>

        <div className="resumen-item">
          <span>Completadas</span>
          <strong className="cantidad-completadas">
            {completadas}
          </strong>
        </div>

        <div className="resumen-item">
          <span>Pendientes</span>
          <strong className="cantidad-pendientes">
            {pendientes}
          </strong>
        </div>

      </div>

      {/* Lista principal de tareas. */}
      <div className="contenedor-lista">

        <div className="titulo-lista">
          <h2>Mis tareas</h2>

          <span>
            {tareas.length} tareas
          </span>
        </div>

        {tareas.length === 0 ? (
          /* Se muestra cuando todavía no existen tareas. */
          <div className="sin-tareas">
            <span>📋</span>

            <h3>
              Todavía no hay tareas
            </h3>

            <p>
              Agregá una actividad utilizando
              el formulario superior.
            </p>
          </div>
        ) : (
          /* Recorre el array y muestra cada tarea. */
          <div className="lista">
            {tareas.map((tarea) => (
              <article
                key={tarea.id}
                className={`
                  tarea
                  ${
                    tarea.completada
                      ? "completada"
                      : ""
                  }
                  ${
                    tarea.importante
                      ? "importante"
                      : ""
                  }
                `}
                onDoubleClick={() =>
                  cambiarImportancia(
                    tarea.id
                  )
                }
                title="Doble click para marcar como importante"
              >
                {/* Información de la tarea. */}
                <div className="informacion-tarea">

                  <div
                    className={
                      tarea.completada
                        ? "indicador completado"
                        : "indicador"
                    }
                  >
                    {tarea.completada
                      ? "✓"
                      : ""}
                  </div>

                  <div>
                    <h3>
                      {tarea.importante &&
                        "⭐ "}

                      {tarea.texto}
                    </h3>

                    <small>
                      {tarea.completada
                        ? "Tarea completada"
                        : tarea.importante
                          ? "Tarea importante"
                          : "Tarea pendiente"}
                    </small>
                  </div>

                </div>

                {/* Cambia el estado mediante click. */}
                <button
                  className={
                    tarea.completada
                      ? "boton-pendiente"
                      : "boton-completar"
                  }
                  onClick={() =>
                    cambiarEstado(
                      tarea.id
                    )
                  }
                >
                  {tarea.completada
                    ? "Marcar pendiente"
                    : "Completar"}
                </button>
              </article>
            ))}
          </div>
        )}

      </div>

      {/* Explica el evento de doble click. */}
      <small className="ayuda">
        Doble click sobre una tarea para
        marcarla como importante ⭐
      </small>

    </section>
  );
}

export default ListaTareas;