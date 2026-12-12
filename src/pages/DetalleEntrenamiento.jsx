import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@apollo/client/react'

import EjercicioTarjeta from '../components/EjercicioTarjeta.jsx'
import { OBTENER_DETALLE_ENTRENAMIENTO } from '../graphql/consultas.js'
import { useSeguimiento } from '../hooks/useSeguimiento.js'

export default function DetalleEntrenamiento() {
  const { id } = useParams()

  const navegar = useNavigate()

  const { registrarEntrenamiento } = useSeguimiento()

  const { data, loading, error } = useQuery(
    OBTENER_DETALLE_ENTRENAMIENTO,
    {
      variables: {
        entrenamientoId: id
      }
    }
  )

  if (loading) {
    return (
      <section className="pagina">
        <output className="estado-panel">
          Consultando detalles del entrenamiento...
        </output>
      </section>
    )
  }

  if (error) {
    return (
      <section className="pagina">
        <div
          className="estado-panel estado-error"
          role="alert"
        >
          <h1>No pudimos consultar el entrenamiento</h1>

          <p>{error.message}</p>

          <Link
            className="boton boton-primario"
            to="/entrenamientos"
          >
            Volver a entrenamientos
          </Link>
        </div>
      </section>
    )
  }

  const entrenamiento = data?.entrenamiento

  if (!entrenamiento) {
    return (
      <section className="pagina">
        <div className="estado-panel">
          <h1>Entrenamiento no encontrado</h1>

          <p>
            El entrenamiento solicitado no está disponible.
          </p>

          <Link
            className="boton boton-primario"
            to="/entrenamientos"
          >
            Explorar entrenamientos
          </Link>
        </div>
      </section>
    )
  }

  function completarEntrenamiento() {
    registrarEntrenamiento(entrenamiento)
    void navegar('/mi-progreso')
  }
  return (
    <section className="pagina">
      <Link
        className="enlace-regreso"
        to="/entrenamientos"
      >
        ← Volver a entrenamientos
      </Link>

      <header className="encabezado-pagina">
        <div className="tarjeta-etiquetas">
          <span className="etiqueta-categoria">
            {entrenamiento.categoria}
          </span>

          <span className="etiqueta-nivel">
            {entrenamiento.nivel}
          </span>
        </div>

        <h1>{entrenamiento.titulo}</h1>

        <p>{entrenamiento.descripcion}</p>
      </header>

      <div className="metricas-grid">
        <div className="metrica">
          <span>Duración estimada</span>

          <strong>
            {entrenamiento.duracionMin} min
          </strong>
        </div>

        <div className="metrica">
          <span>Calorías estimadas</span>

          <strong>
            {entrenamiento.caloriasQuemadas} kcal
          </strong>
        </div>

        <div className="metrica">
          <span>Ejercicios</span>

          <strong>
            {entrenamiento.ejercicios.length}
          </strong>
        </div>
      </div>

      <section className="seccion-ejercicios">
        <h2>Plan de entrenamiento</h2>

        <div className="ejercicios-lista">
          {entrenamiento.ejercicios.map(
            (ejercicio, indice) => (
              <EjercicioTarjeta
                key={ejercicio.id}
                ejercicio={ejercicio}
                posicion={indice + 1}
              />
            )
          )}
        </div>
      </section>

      <section className="completar-entrenamiento">
        <div>
          <h2>¿Has completado este entrenamiento?</h2>

          <p>
            Registra tu sesión y continúa construyendo
            tu progreso deportivo.
          </p>
        </div>

        <button
          className="boton boton-primario"
          type="button"
          onClick={completarEntrenamiento}
        >
          Registrar entrenamiento completado
        </button>
      </section>

      <p className="nota-informativa">
        Las calorías y la duración son estimaciones
        referenciales. El gasto energético real depende
        de las características individuales y de la
        intensidad del entrenamiento.
      </p>
    </section>
  )
}