import { Link } from 'react-router'
import { formatearFecha } from '../utils/seguimiento.js'

export default function RegistroTarjeta({
  registro,
  onEliminar
}) {
  return (
    <article className="registro-tarjeta">
      <div className="registro-contenido">
        <div className="tarjeta-etiquetas">
          <span className="etiqueta-categoria">
            {registro.categoria}
          </span>

          <span className="etiqueta-completado">
            Completado
          </span>
        </div>

        <h3>{registro.titulo}</h3>

        <time dateTime={registro.fecha}>
          {formatearFecha(registro.fecha)}
        </time>

        <dl className="registro-datos">
          <div>
            <dt>Duración estimada</dt>
            <dd>{registro.duracionMin} min</dd>
          </div>

          <div>
            <dt>Calorías estimadas</dt>
            <dd>{registro.caloriasQuemadas} kcal</dd>
          </div>
        </dl>
      </div>

      <div className="registro-acciones">
        <Link
          className="boton boton-secundario"
          to={`/entrenamientos/${registro.entrenamientoId}`}
        >
          Ver entrenamiento
        </Link>

        <button
          className="boton boton-peligro"
          type="button"
          aria-label={`Eliminar registro: ${registro.titulo}`}
          onClick={() => onEliminar(registro.id)}
        >
          Eliminar registro
        </button>
      </div>
    </article>
  )
}