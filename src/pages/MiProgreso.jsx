import { Link } from 'react-router'

import RegistroTarjeta from '../components/RegistroTarjeta.jsx'
import { useSeguimiento } from '../hooks/useSeguimiento.js'

export default function MiProgreso() {
  const {
    registros,
    estadisticas,
    errorPersistencia,
    eliminarRegistro
  } = useSeguimiento()

  return (
    <section className="pagina">
      <header className="encabezado-pagina">
        <span className="etiqueta-marca">
          TU EVOLUCIÓN DEPORTIVA
        </span>

        <h1>Mi progreso</h1>

        <p>
          Cada entrenamiento registrado representa
          un paso más hacia tus objetivos.
        </p>
      </header>

      {errorPersistencia && (
        <div
          className="nota-advertencia"
          role="alert"
        >
          {errorPersistencia}
        </div>
      )}

      <div
        className="metricas-grid"
        aria-label="Estadísticas de entrenamiento"
        aria-live="polite"
      >
        <div className="metrica">
          <span>Entrenamientos completados</span>

          <strong>{estadisticas.sesiones}</strong>
        </div>

        <div className="metrica">
          <span>Tiempo estimado acumulado</span>

          <strong>
            {estadisticas.minutos} min
          </strong>
        </div>

        <div className="metrica">
          <span>Calorías estimadas acumuladas</span>

          <strong>
            {estadisticas.calorias} kcal
          </strong>
        </div>
      </div>

      <section className="seccion-ejercicios">
        <h2>Historial de entrenamientos</h2>

        {registros.length === 0 ? (
          <div className="estado-panel">
            <h3>Aún no tienes entrenamientos registrados</h3>

            <p>
              Completa tu primera sesión y comienza
              a construir tu historial deportivo.
            </p>

            <Link
              className="boton boton-primario"
              to="/entrenamientos"
            >
              Explorar entrenamientos
            </Link>
          </div>
        ) : (
          <div className="registros-lista">
            {registros.map(registro => (
              <RegistroTarjeta
                key={registro.id}
                registro={registro}
                onEliminar={eliminarRegistro}
              />
            ))}
          </div>
        )}
      </section>

      <p className="nota-informativa">
        Los registros se almacenan localmente en este
        navegador. La duración y las calorías acumuladas
        corresponden a estimaciones de los entrenamientos
        registrados.
      </p>
    </section>
  )
}