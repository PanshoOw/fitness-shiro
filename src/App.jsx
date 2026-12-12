import { Link, Route, Routes } from 'react-router'

import BarraNavegacion from './components/BarraNavegacion.jsx'
import Inicio from './pages/Inicio.jsx'
import Entrenamientos from './pages/Entrenamientos.jsx'
import DetalleEntrenamiento from './pages/DetalleEntrenamiento.jsx'
import MiProgreso from './pages/MiProgreso.jsx'
import PaginaNoEncontrada from './pages/PaginaNoEncontrada.jsx'

import './App.css'

export default function App() {
  return (
    <div className="aplicacion">
      <header className="cabecera">
        <div className="cabecera-contenido">
          <Link className="marca" to="/">
            FITNESS <span>SHIRO</span>
          </Link>

          <BarraNavegacion />
        </div>
      </header>

      <main className="contenido-principal">
        <Routes>
          <Route
            path="/"
            element={<Inicio />}
          />

          <Route
            path="/entrenamientos"
            element={<Entrenamientos />}
          />

          <Route
            path="/entrenamientos/:id"
            element={<DetalleEntrenamiento />}
          />

          <Route
            path="/mi-progreso"
            element={<MiProgreso />}
          />

          <Route
            path="*"
            element={<PaginaNoEncontrada />}
          />
        </Routes>
      </main>

      <footer className="pie-pagina">
        <strong>
          FITNESS <span>SHIRO</span>
        </strong>

        <p>Entrena con propósito.</p>

        <small>
          Proyecto académico · Desarrollo Frontend II
        </small>
      </footer>
    </div>
  )
}