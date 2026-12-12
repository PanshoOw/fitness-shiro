import {
  describe,
  expect,
  test
} from '@jest/globals'

import { http, HttpResponse } from 'msw/http'

import { server } from '../../src/mocks/server.js'

import {
  obtenerEntrenamientos
} from '../../src/services/entrenamientosService.js'

describe('entrenamientosService', () => {
  test('recupera los ocho entrenamientos disponibles', async () => {
    const entrenamientos = await obtenerEntrenamientos()

    expect(entrenamientos).toHaveLength(8)

    expect(entrenamientos).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'fuerza-inferior',
          titulo: 'Fuerza de tren inferior',
          categoria: 'Fuerza',
          duracionMin: 60
        })
      ])
    )
  })

  test('gestiona un error HTTP 500', async () => {
    await expect(
      obtenerEntrenamientos({
        simulacion: '500'
      })
    ).rejects.toThrow(
      'El servidor respondió con un error HTTP 500.'
    )
  })

  test('gestiona otros errores HTTP', async () => {
    server.use(
      http.get('*/api/entrenamientos', () => {
        return HttpResponse.json(
          {
            mensaje: 'Servicio no disponible'
          },
          {
            status: 503
          }
        )
      })
    )

    await expect(
      obtenerEntrenamientos()
    ).rejects.toThrow(
      'El servidor respondió con un error HTTP 503.'
    )
  })

  test('detecta una respuesta JSON inválida', async () => {
    await expect(
      obtenerEntrenamientos({
        simulacion: 'json-invalido'
      })
    ).rejects.toThrow(
      'El servidor devolvió información JSON inválida.'
    )
  })

  test('gestiona errores de conexión', async () => {
    await expect(
      obtenerEntrenamientos({
        simulacion: 'red'
      })
    ).rejects.toThrow(
      'No fue posible conectar con el servicio de entrenamientos.'
    )
  })

  test('rechaza una respuesta con una estructura incorrecta', async () => {
    server.use(
      http.get('*/api/entrenamientos', () => {
        return HttpResponse.json({
          entrenamientos: null
        })
      })
    )

    await expect(
      obtenerEntrenamientos()
    ).rejects.toThrow(TypeError)
  })

  test('acepta correctamente un listado vacío', async () => {
    server.use(
      http.get('*/api/entrenamientos', () => {
        return HttpResponse.json({
          entrenamientos: []
        })
      })
    )

    await expect(
      obtenerEntrenamientos()
    ).resolves.toEqual([])
  })

  test('permite cancelar una solicitud mediante AbortController', async () => {
    const controlador = new AbortController()

    controlador.abort()

    await expect(
      obtenerEntrenamientos({
        signal: controlador.signal
      })
    ).rejects.toMatchObject({
      name: 'AbortError'
    })
  })
})