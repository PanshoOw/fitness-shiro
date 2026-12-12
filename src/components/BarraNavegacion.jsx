import { NavLink } from 'react-router'

export default function BarraNavegacion() {
  return (
    <nav
      className="navegacion"
      aria-label="Navegación principal"
    >
      <NavLink to="/" end>
        Inicio
      </NavLink>

      <NavLink to="/entrenamientos">
        Entrenamientos
      </NavLink>

      <NavLink to="/mi-progreso">
        Mi progreso
      </NavLink>
    </nav>
  )
}