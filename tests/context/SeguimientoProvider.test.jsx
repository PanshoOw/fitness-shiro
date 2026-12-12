import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test
} from '@jest/globals'

import {
  act,
  renderHook
} from '@testing-library/react'

import SeguimientoProvider from '../../src/context/SeguimientoProvider.jsx'
import { useSeguimiento } from '../../src/hooks/useSeguimiento.js'

describe('SeguimientoProvider', () => {
  const clave = 'fitness-shiro-registros'

  const entrenamientoInferior = {
    id: 'fuerza-inferior',
    titulo: 'Fuerza de tren inferior',
    categoria: 'Fuerza',
    duracionMin: 60,
    caloriasQuemadas: 320
  }

  const entrenamientoSuperior = {
    id: 'fuerza-superior',
    titulo: 'Fuerza de tren superior',
    categoria: 'Fuerza',
    duracionMin: 55,
    caloriasQuemadas: 280
  }

  const registroExistente = {
    id: 'registro-001',
    entrenamientoId: 'fuerza-inferior',
    titulo: 'Fuerza de tren inferior',
    categoria: 'Fuerza',
    duracionMin: 60,
    caloriasQuemadas: 320,
    fecha: '2026-12-12T15:00:00.000Z'
  }

  function renderizarSeguimiento() {
    return renderHook(
      () => useSeguimiento(),
      {
        wrapper: SeguimientoProvider
      }
    )
  }

  beforeEach(() => {
    globalThis.localStorage.clear()
  })

  afterEach(() => {
    jest.restoreAllMocks()
    globalThis.localStorage.clear()
  })

  test('inicializa el contexto sin registros y con estadísticas en cero', () => {
    const { result } = renderizarSeguimiento()

    expect(result.current.registros).toEqual([])

    expect(result.current.estadisticas).toEqual({
      sesiones: 0,
      minutos: 0,
      calorias: 0
    })

    expect(
      result.current.errorPersistencia
    ).toBeNull()
  })

  test('recupera los registros previamente almacenados', () => {
    globalThis.localStorage.setItem(
      clave,
      JSON.stringify([registroExistente])
    )

    const { result } = renderizarSeguimiento()

    expect(result.current.registros).toEqual([
      registroExistente
    ])

    expect(result.current.estadisticas).toEqual({
      sesiones: 1,
      minutos: 60,
      calorias: 320
    })
  })

  test('registra un entrenamiento y actualiza las estadísticas y el almacenamiento', () => {
    const { result } = renderizarSeguimiento()

    act(() => {
      result.current.registrarEntrenamiento(
        entrenamientoInferior
      )
    })

    expect(
      result.current.registros
    ).toHaveLength(1)

    expect(
      result.current.registros[0]
    ).toMatchObject({
      entrenamientoId: 'fuerza-inferior',
      titulo: 'Fuerza de tren inferior',
      duracionMin: 60,
      caloriasQuemadas: 320
    })

    expect(result.current.estadisticas).toEqual({
      sesiones: 1,
      minutos: 60,
      calorias: 320
    })

    const almacenados = JSON.parse(
      globalThis.localStorage.getItem(clave)
    )

    expect(almacenados).toEqual(
      result.current.registros
    )
  })

  test('permite registrar el mismo entrenamiento en diferentes sesiones', () => {
    const { result } = renderizarSeguimiento()

    act(() => {
      result.current.registrarEntrenamiento(
        entrenamientoInferior
      )
    })

    act(() => {
      result.current.registrarEntrenamiento(
        entrenamientoInferior
      )
    })

    expect(
      result.current.registros
    ).toHaveLength(2)

    expect(
      result.current.registros[0].id
    ).not.toBe(
      result.current.registros[1].id
    )

    expect(result.current.estadisticas).toEqual({
      sesiones: 2,
      minutos: 120,
      calorias: 640
    })
  })

  test('elimina un registro y recalcula las estadísticas acumuladas', () => {
    const { result } = renderizarSeguimiento()

    act(() => {
      result.current.registrarEntrenamiento(
        entrenamientoInferior
      )
    })

    act(() => {
      result.current.registrarEntrenamiento(
        entrenamientoSuperior
      )
    })

    expect(result.current.estadisticas).toEqual({
      sesiones: 2,
      minutos: 115,
      calorias: 600
    })

    const registroEliminar =
      result.current.registros[0].id

    act(() => {
      result.current.eliminarRegistro(
        registroEliminar
      )
    })

    expect(
      result.current.registros
    ).toHaveLength(1)

    expect(result.current.estadisticas).toEqual({
      sesiones: 1,
      minutos: 60,
      calorias: 320
    })

    expect(
      JSON.parse(
        globalThis.localStorage.getItem(clave)
      )
    ).toEqual(result.current.registros)
  })

  test('gestiona errores al recuperar registros almacenados', () => {
    globalThis.localStorage.setItem(
      clave,
      '{ json incorrecto'
    )

    const { result } = renderizarSeguimiento()

    expect(result.current.registros).toEqual([])

    expect(
      result.current.errorPersistencia
    ).toBe(
      'No fue posible recuperar el historial de entrenamientos.'
    )

    expect(result.current.estadisticas).toEqual({
      sesiones: 0,
      minutos: 0,
      calorias: 0
    })
  })

  test('conserva los registros en memoria cuando falla el almacenamiento y permite recuperarse', () => {
    const { result } = renderizarSeguimiento()

    const almacenamiento = jest.spyOn(
      globalThis.Storage.prototype,
      'setItem'
    ).mockImplementation(() => {
      throw new Error('Almacenamiento no disponible')
    })

    act(() => {
      result.current.registrarEntrenamiento(
        entrenamientoInferior
      )
    })

    expect(
      result.current.registros
    ).toHaveLength(1)

    expect(
      result.current.errorPersistencia
    ).toContain(
      'No fue posible guardar los cambios en el navegador.'
    )

    expect(result.current.estadisticas).toEqual({
      sesiones: 1,
      minutos: 60,
      calorias: 320
    })

    almacenamiento.mockRestore()

    act(() => {
      result.current.registrarEntrenamiento(
        entrenamientoSuperior
      )
    })

    expect(
      result.current.errorPersistencia
    ).toBeNull()

    expect(
      result.current.registros
    ).toHaveLength(2)

    expect(
      JSON.parse(
        globalThis.localStorage.getItem(clave)
      )
    ).toEqual(result.current.registros)
  })

  test('conserva los registros después de desmontar y volver a montar el proveedor', () => {
    const { result, unmount } =
      renderizarSeguimiento()

    act(() => {
      result.current.registrarEntrenamiento(
        entrenamientoInferior
      )
    })

    const registrosGuardados =
      result.current.registros

    unmount()

    const nuevoSeguimiento =
      renderizarSeguimiento()

    expect(
      nuevoSeguimiento.result.current.registros
    ).toEqual(registrosGuardados)

    expect(
      nuevoSeguimiento.result.current.estadisticas
    ).toEqual({
      sesiones: 1,
      minutos: 60,
      calorias: 320
    })
  })
})