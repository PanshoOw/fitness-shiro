export default function EjercicioTarjeta({
  ejercicio,
  posicion
}) {
  return (
    <article className="ejercicio-tarjeta">
      <span
        className="ejercicio-numero"
        aria-hidden="true"
      >
        {String(posicion).padStart(2, '0')}
      </span>

      <div className="ejercicio-contenido">
        <h3>{ejercicio.nombre}</h3>

        <dl className="ejercicio-datos">
          <div>
            <dt>Series</dt>
            <dd>{ejercicio.series}</dd>
          </div>

          <div>
            <dt>Repeticiones</dt>
            <dd>{ejercicio.repeticiones}</dd>
          </div>

          <div>
            <dt>Descanso</dt>
            <dd>{ejercicio.descansoSeg} s</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}