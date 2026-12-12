import { http, HttpResponse } from 'msw/http'
import { delay } from 'msw/utils/delay'
import { entrenamientos } from './datosEntrenamientos.js'

export const handlers = [
  http.get('*/api/entrenamientos', async ({ request }) => {
    const url = new URL(request.url)
    const simulacion = url.searchParams.get('simular')

    await delay(600)

    if (simulacion === '500') {
      return HttpResponse.json(
        {
          mensaje: 'Error interno del servidor'
        },
        {
          status: 500
        }
      )
    }

    if (simulacion === 'json-invalido') {
      return new HttpResponse('{ json incorrecto', {
        status: 200,
        headers: {
          'Content-Type': 'application/json'
        }
      })
    }

    if (simulacion === 'red') {
      return HttpResponse.error()
    }

    return HttpResponse.json({
      entrenamientos
    })
  })
]