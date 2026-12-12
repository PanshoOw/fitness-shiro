import { useCallback, useMemo, useState } from 'react'

import { SeguimientoContext } from './SeguimientoContext.js'

import {
  cargarRegistros,
  guardarRegistros,
  crearRegistro,
  calcularEstadisticas
} from '../utils/seguimiento.js'

function obtenerEstadoInicial() {
  try {
    return {
      registros: cargarRegistros(),
      errorPersistencia: null
    }
  } catch (error) {
    return {
      registros: [],
      errorPersistencia: error.message
    }
  }
}

export default function SeguimientoProvider({
  children
}) {
  const [estado, setEstado] = useState(
    obtenerEstadoInicial
  )

  const actualizarRegistros = useCallback(registros => {
    try {
      guardarRegistros(registros)

      setEstado({
        registros,
        errorPersistencia: null
      })
    } catch {
      setEstado({
        registros,
        errorPersistencia:
          'No fue posible guardar los cambios en el navegador. Los registros se conservarán temporalmente durante esta sesión.'
      })
    }
  }, [])

  const registrarEntrenamiento = useCallback(entrenamiento => {
    const registro = crearRegistro(entrenamiento)

    actualizarRegistros([
      registro,
      ...estado.registros
    ])
  }, [actualizarRegistros, estado.registros])

  const eliminarRegistro = useCallback(id => {
    actualizarRegistros(
      estado.registros.filter(registro =>
        registro.id !== id
      )
    )
  }, [actualizarRegistros, estado.registros])

  const estadisticas = useMemo(
    () => calcularEstadisticas(estado.registros),
    [estado.registros]
  )

  const valor = useMemo(() => ({
    registros: estado.registros,
    errorPersistencia: estado.errorPersistencia,
    estadisticas,
    registrarEntrenamiento,
    eliminarRegistro
  }), [
    estado.registros,
    estado.errorPersistencia,
    estadisticas,
    registrarEntrenamiento,
    eliminarRegistro
  ])

  return (
    <SeguimientoContext.Provider value={valor}>
      {children}
    </SeguimientoContext.Provider>
  )
}