/* Define las propiedades que recibe la tarjeta. */
interface TarjetaProps {
  nombre: string;
  apellido: string;
  profesion: string;
  imagen: string;
  destacado: boolean;
  onDestacar: () => void;
}

/* Muestra la tarjeta de presentación con datos recibidos por props. */
function TarjetaPresentacion({
  nombre,
  apellido,
  profesion,
  imagen,
  destacado,
  onDestacar,
}: TarjetaProps) {
  return (
    <article
      className={
        destacado
          ? "tarjeta-presentacion destacada"
          : "tarjeta-presentacion"
      }
      onDoubleClick={onDestacar}
      title="Doble click para destacar la tarjeta"
    >
      {/* Muestra el avatar obtenido desde una API web. */}
      <div className="contenedor-imagen">
        <img
          src={imagen}
          alt={`Avatar de ${nombre} ${apellido}`}
        />
      </div>

      {/* Información personal de la tarjeta. */}
      <div className="datos-personales">
        <span className="etiqueta">
          Tarjeta de presentación
        </span>

        <h2>
          {nombre} {apellido}
        </h2>

        <p className="profesion">
          {profesion}
        </p>

        <p className="descripcion">
          Esta tarjeta fue creada utilizando un
          componente de React y recibe sus datos
          mediante props de TypeScript.
        </p>

        <small>
          Hacé doble click sobre la tarjeta para destacarla.
        </small>
      </div>
    </article>
  );
}

export default TarjetaPresentacion;