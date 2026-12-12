import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

import EntrenamientoTarjeta from '../components/EntrenamientoTarjeta.jsx'
import FiltrosEntrenamientos from '../components/FiltrosEntrenamientos.jsx'
import { obtenerEntrenamientos } from '../services/entrenamientosService.js'
import { filtrarEntrenamientos } from '../utils/filtrarEntrenamientos.js'

function CatalogoEntrenamientos({ simulacion }) {
  const [estado, setEstado] = useState({
    datos: [],
    cargando: true,
    error: null
  })

  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controlador = new AbortController()

    obtenerEntrenamientos({
      signal: controlador.signal,
      simulacion
    })
      .then(datos => {
        if (!controlador.signal.aborted) {
          setEstado({
            datos,
            cargando: false,
            error: null
          })
        }
      })
      .catch(error => {
        if (!controlador.signal.aborted) {
          setEstado({
            datos: [],
            cargando: false,
            error: error.message
          })
        }
      })

    return () => controlador.abort()
  }, [intento, simulacion])

  function reintentar() {
    setEstado({
      datos: [],
      cargando: true,
      error: null
    })

    setIntento(anterior => anterior + 1)
  }

  function limpiarFiltros() {
    setBusqueda('')
    setCategoria('Todas')
  }

  const categorias = [
    ...new Set(
        estado.datos.map(entrenamiento =>
        entrenamiento.categoria
        )
    )
  ].sort((a, b) => a.localeCompare(b, 'es-CL'))

  const resultados = filtrarEntrenamientos(
    estado.datos,
    busqueda,
    categoria
  )

  return (
    <section className="pagina">
      <header className="encabezado-pagina">
        <span className="etiqueta-marca">
          CATÁLOGO DE ENTRENAMIENTOS
        </span>

        <h1>Encuentra tu próximo desafío</h1>

        <p>
          Explora nuestras planificaciones deportivas
          y selecciona tu próximo entrenamiento.
        </p>
      </header>

      {estado.cargando && (
        <output className="estado-panel">
          Cargando entrenamientos disponibles...
        </output>
      )}

      {estado.error && (
        <div className="estado-panel estado-error" role="alert">
          <h2>No pudimos cargar los entrenamientos</h2>

          <p>{estado.error}</p>

          <button
            className="boton boton-primario"
            type="button"
            onClick={reintentar}
          >
            Reintentar
          </button>
        </div>
      )}

      {!estado.cargando && !estado.error && (
        <>
          <FiltrosEntrenamientos
            busqueda={busqueda}
            categoria={categoria}
            categorias={categorias}
            onBusquedaChange={setBusqueda}
            onCategoriaChange={setCategoria}
            onLimpiar={limpiarFiltros}
          />

          <p
            className="contador-resultados"
            aria-live="polite"
          >
            Entrenamientos encontrados: {resultados.length}
          </p>

          {resultados.length === 0 ? (
            <div className="estado-panel">
              <h2>No encontramos entrenamientos</h2>

              <p>
                Prueba con otros términos o categorías.
              </p>

              <button
                className="boton boton-secundario"
                type="button"
                onClick={limpiarFiltros}
              >
                Restablecer búsqueda
              </button>
            </div>
          ) : (
            <div className="entrenamientos-grid">
              {resultados.map(entrenamiento => (
                <EntrenamientoTarjeta
                  key={entrenamiento.id}
                  entrenamiento={entrenamiento}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default function Entrenamientos() {
  const [parametros] = useSearchParams()
  const simulacion = parametros.get('simular')

  return (
    <CatalogoEntrenamientos
      key={simulacion ?? 'normal'}
      simulacion={simulacion}
    />
  )
}