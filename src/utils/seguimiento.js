const CLAVE_ALMACENAMIENTO = 'fitness-shiro-registros'

function esRegistroValido(registro) {
  return (
    typeof registro?.id === 'string' &&
    typeof registro.entrenamientoId === 'string' &&
    typeof registro.titulo === 'string' &&
    typeof registro.categoria === 'string' &&
    typeof registro.fecha === 'string' &&
    Number.isFinite(Date.parse(registro.fecha)) &&
    Number.isFinite(registro.duracionMin) &&
    Number.isFinite(registro.caloriasQuemadas) &&
    registro.duracionMin > 0 &&
    registro.caloriasQuemadas >= 0
  )
}

export function cargarRegistros() {
  try {
    const contenido = localStorage.getItem(
      CLAVE_ALMACENAMIENTO
    )

    if (contenido === null) {
      return []
    }

    const registros = JSON.parse(contenido)

    if (!Array.isArray(registros)) {
      throw new TypeError(
        'Los registros almacenados no tienen el formato esperado.'
      )
    }

    return registros.filter(esRegistroValido)
  } catch (error) {
    throw new Error(
      'No fue posible recuperar el historial de entrenamientos.',
      { cause: error }
    )
  }
}

export function guardarRegistros(registros) {
  localStorage.setItem(
    CLAVE_ALMACENAMIENTO,
    JSON.stringify(registros)
  )
}

export function crearRegistro(entrenamiento) {
  return {
    id: globalThis.crypto.randomUUID(),
    entrenamientoId: entrenamiento.id,
    titulo: entrenamiento.titulo,
    categoria: entrenamiento.categoria,
    duracionMin: entrenamiento.duracionMin,
    caloriasQuemadas: entrenamiento.caloriasQuemadas,
    fecha: new Date().toISOString()
  }
}

export function calcularEstadisticas(registros) {
  return registros.reduce(
    (estadisticas, registro) => ({
      sesiones: estadisticas.sesiones + 1,
      minutos: estadisticas.minutos + registro.duracionMin,
      calorias:
        estadisticas.calorias + registro.caloriasQuemadas
    }),
    {
      sesiones: 0,
      minutos: 0,
      calorias: 0
    }
  )
}

export function formatearFecha(fecha) {
  return new Intl.DateTimeFormat('es-CL', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(fecha))
}