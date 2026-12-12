import {
  beforeEach,
  describe,
  expect,
  test
} from '@jest/globals'

import {
  cargarRegistros,
  guardarRegistros,
  crearRegistro,
  calcularEstadisticas,
  formatearFecha
} from '../../src/utils/seguimiento.js'

describe('Utilidades de seguimiento deportivo', () => {
  const clave = 'fitness-shiro-registros'

  const entrenamiento = {
    id: 'fuerza-inferior',
    titulo: 'Fuerza de tren inferior',
    categoria: 'Fuerza',
    duracionMin: 60,
    caloriasQuemadas: 320
  }

  const registro = {
    id: 'registro-001',
    entrenamientoId: entrenamiento.id,
    titulo: entrenamiento.titulo,
    categoria: entrenamiento.categoria,
    duracionMin: entrenamiento.duracionMin,
    caloriasQuemadas: entrenamiento.caloriasQuemadas,
    fecha: '2026-12-12T15:00:00.000Z'
  }

  beforeEach(() => {
    globalThis.localStorage.clear()
  })

  test('devuelve un historial vacío cuando no existen registros', () => {
    expect(cargarRegistros()).toEqual([])
  })

  test('guarda y recupera los registros correctamente', () => {
    guardarRegistros([registro])

    expect(cargarRegistros()).toEqual([
      registro
    ])
  })

  test('descarta registros almacenados que no cumplen el formato esperado', () => {
    const registrosInvalidos = [
      null,
      { ...registro, id: 123 },
      { ...registro, entrenamientoId: null },
      { ...registro, titulo: 123 },
      { ...registro, categoria: null },
      { ...registro, fecha: 123 },
      { ...registro, fecha: 'fecha-invalida' },
      { ...registro, duracionMin: '60' },
      { ...registro, caloriasQuemadas: '320' },
      { ...registro, duracionMin: 0 },
      { ...registro, caloriasQuemadas: -100 }
    ]

    guardarRegistros([
      registro,
      ...registrosInvalidos
    ])

    expect(cargarRegistros()).toEqual([
      registro
    ])
  })

  test('gestiona errores cuando el almacenamiento contiene JSON inválido', () => {
    globalThis.localStorage.setItem(
      clave,
      '{ json incorrecto'
    )

    expect(() => cargarRegistros()).toThrow(
      'No fue posible recuperar el historial de entrenamientos.'
    )
  })

  test('rechaza datos almacenados que no son un arreglo', () => {
    globalThis.localStorage.setItem(
      clave,
      JSON.stringify({ registros: [] })
    )

    expect(() => cargarRegistros()).toThrow(
      'No fue posible recuperar el historial de entrenamientos.'
    )
  })

  test('crea registros con identificadores únicos y fechas válidas', () => {
    const primerRegistro = crearRegistro(entrenamiento)
    const segundoRegistro = crearRegistro(entrenamiento)

    expect(primerRegistro).toMatchObject({
      entrenamientoId: entrenamiento.id,
      titulo: entrenamiento.titulo,
      categoria: entrenamiento.categoria,
      duracionMin: 60,
      caloriasQuemadas: 320
    })

    expect(typeof primerRegistro.id).toBe('string')

    expect(primerRegistro.id).not.toBe(
      segundoRegistro.id
    )

    expect(
      Number.isFinite(
        Date.parse(primerRegistro.fecha)
      )
    ).toBe(true)
  })

  test('devuelve estadísticas en cero cuando no existen registros', () => {
    expect(
      calcularEstadisticas([])
    ).toEqual({
      sesiones: 0,
      minutos: 0,
      calorias: 0
    })
  })

  test('calcula correctamente las estadísticas acumuladas', () => {
    const segundoRegistro = {
      ...registro,
      id: 'registro-002',
      duracionMin: 55,
      caloriasQuemadas: 280
    }

    const tercerRegistro = {
      ...registro,
      id: 'registro-003',
      duracionMin: 35,
      caloriasQuemadas: 220
    }

    const resultado = calcularEstadisticas([
      registro,
      segundoRegistro,
      tercerRegistro
    ])

    expect(resultado).toEqual({
      sesiones: 3,
      minutos: 150,
      calorias: 820
    })
  })

  test('formatea las fechas utilizando la configuración regional chilena', () => {
    const fechaEsperada = new Intl.DateTimeFormat(
      'es-CL',
      {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    ).format(new Date(registro.fecha))

    expect(
      formatearFecha(registro.fecha)
    ).toBe(fechaEsperada)
  })
})