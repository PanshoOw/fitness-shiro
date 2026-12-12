import { Link } from 'react-router'

const caracteristicas = [
  {
    numero: '01',
    titulo: 'Encuentra tu entrenamiento',
    descripcion:
      'Explora diferentes categorías y selecciona las sesiones que se adapten a tus objetivos.'
  },
  {
    numero: '02',
    titulo: 'Conoce cada ejercicio',
    descripcion:
      'Consulta series, repeticiones, descansos y duración de cada planificación.'
  },
  {
    numero: '03',
    titulo: 'Construye tu progreso',
    descripcion:
      'Organiza tu actividad física y desarrolla hábitos de entrenamiento constantes.'
  }
]

export default function Inicio() {
  return (
    <div className="pagina-inicio">
      <section className="hero">
        <div className="hero-contenido">
          <span className="etiqueta-marca">
            FITNESS · PERFORMANCE · PROGRESS
          </span>

          <h1>
            Entrena con{' '}
            <span>propósito.</span>
          </h1>

          <p>
            Descubre nuevas formas de entrenar, organiza
            tus sesiones y construye tu progreso deportivo
            con Fitness Shiro.
          </p>

          <Link
            className="boton boton-primario"
            to="/entrenamientos"
          >
            Explorar entrenamientos{' '}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="hero-panel">
          <span className="etiqueta-marca">
            TU PRÓXIMO DESAFÍO
          </span>

          <strong>SUPERACIÓN</strong>

          <p>
            Cada sesión cuenta.
            Cada esfuerzo construye tu progreso.
          </p>

          <div className="hero-indicadores">
            <div>
              <strong>08</strong>
              <span>Entrenamientos</span>
            </div>

            <div>
              <strong>07</strong>
              <span>Categorías</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Niveles</span>
            </div>
          </div>
        </div>
      </section>

      <section className="caracteristicas">
        <div className="encabezado-seccion">
          <span className="etiqueta-marca">
            TU EVOLUCIÓN COMIENZA AQUÍ
          </span>

          <h2>Entrena de manera inteligente</h2>
        </div>

        <div className="caracteristicas-grid">
          {caracteristicas.map(caracteristica => (
            <article
              className="caracteristica-tarjeta"
              key={caracteristica.numero}
            >
              <span>{caracteristica.numero}</span>

              <h3>{caracteristica.titulo}</h3>

              <p>{caracteristica.descripcion}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}