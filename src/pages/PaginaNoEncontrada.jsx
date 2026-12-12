import { Link } from 'react-router'

export default function PaginaNoEncontrada() {
  return (
    <section className="pagina">
      <div className="estado-panel pagina-404">
        <span className="codigo-error">404</span>

        <h1>Fuera de la zona de entrenamiento</h1>

        <p>
          La página que buscas no existe.
          Volvamos al punto de partida.
        </p>

        <Link
          className="boton boton-primario"
          to="/"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}