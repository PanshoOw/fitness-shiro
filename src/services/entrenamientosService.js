import { construirUrlApi } from '../utils/urlApi.js'

async function solicitarEntrenamientos(url, signal) {
  try {
    return await fetch(url, { signal })
  } catch (error) {
    if (signal?.aborted) {
      throw error
    }

    throw new Error(
      'No fue posible conectar con el servicio de entrenamientos.',
      { cause: error }
    )
  }
}

async function procesarRespuesta(respuesta) {
  if (!respuesta.ok) {
    throw new Error(
      `El servidor respondió con un error HTTP ${respuesta.status}.`
    )
  }

  try {
    return await respuesta.json()
  } catch (error) {
    if (error?.name === 'SyntaxError') {
      throw new Error(
        'El servidor devolvió información JSON inválida.',
        { cause: error }
      )
    }

    throw new Error(
      'No fue posible leer la respuesta del servidor.',
      { cause: error }
    )
  }
}

export async function obtenerEntrenamientos({
  signal,
  simulacion
} = {}) {
  const url = new URL(
    construirUrlApi('api/entrenamientos')
  )

  if (simulacion) {
    url.searchParams.set('simular', simulacion)
  }

  const respuesta = await solicitarEntrenamientos(url, signal)
  const datos = await procesarRespuesta(respuesta)

  if (!Array.isArray(datos?.entrenamientos)) {
    throw new TypeError(
      'La respuesta del servidor no tiene el formato esperado.'
    )
  }

  return datos.entrenamientos
}