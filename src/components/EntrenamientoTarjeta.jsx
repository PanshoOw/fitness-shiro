import { Link } from 'react-router'

export default function EntrenamientoTarjeta({
  entrenamiento
}) {
  return (
    <article className="entrenamiento-tarjeta">
      <div className="tarjeta-etiquetas">
        <span className="etiqueta-categoria">
          {entrenamiento.categoria}
        </span>

        <span className="etiqueta-nivel">
          {entrenamiento.nivel}
        </span>
      </div>

      <h2>{entrenamiento.titulo}</h2>

      <p>{entrenamiento.descripcion}</p>

      <div className="tarjeta-informacion">
        <span>Duración estimada</span>

        <strong>
          {entrenamiento.duracionMin} min
        </strong>
      </div>

      <Link
        className="boton boton-primario"
        to={`/entrenamientos/${entrenamiento.id}`}
        aria-label={`Ver entrenamiento: ${entrenamiento.titulo}`}
      >
        Ver entrenamiento
        <span aria-hidden="true"> →</span>
      </Link>
    </article>
  )
}