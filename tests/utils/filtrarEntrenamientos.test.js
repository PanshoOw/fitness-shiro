import {
  describe,
  expect,
  test
} from '@jest/globals'

import {
  filtrarEntrenamientos
} from '../../src/utils/filtrarEntrenamientos.js'

describe('filtrarEntrenamientos', () => {
  const entrenamientos = [
    {
      id: 'fuerza-inferior',
      titulo: 'Fuerza de tren inferior',
      categoria: 'Fuerza'
    },
    {
      id: 'fuerza-superior',
      titulo: 'Fuerza de tren superior',
      categoria: 'Fuerza'
    },
    {
      id: 'resistencia-aerobica',
      titulo: 'Resistencia aeróbica',
      categoria: 'Cardio'
    },
    {
      id: 'movilidad-articular',
      titulo: 'Movilidad y control articular',
      categoria: 'Movilidad'
    }
  ]

  test('devuelve todos los entrenamientos sin filtros', () => {
    expect(
      filtrarEntrenamientos(entrenamientos, '', 'Todas')
    ).toEqual(entrenamientos)
  })

  test('permite buscar sin distinguir mayúsculas y minúsculas', () => {
    const resultado = filtrarEntrenamientos(
      entrenamientos,
      'FUERZA',
      'Todas'
    )

    expect(resultado).toHaveLength(2)
  })

  test('permite buscar sin considerar las tildes', () => {
    const resultado = filtrarEntrenamientos(
      entrenamientos,
      'aerobica',
      'Todas'
    )

    expect(resultado).toHaveLength(1)

    expect(resultado[0].id).toBe(
      'resistencia-aerobica'
    )
  })

  test('filtra correctamente por categoría', () => {
    const resultado = filtrarEntrenamientos(
      entrenamientos,
      '',
      'Movilidad'
    )

    expect(resultado).toHaveLength(1)

    expect(resultado[0].id).toBe(
      'movilidad-articular'
    )
  })

  test('combina la búsqueda y la categoría', () => {
    const resultado = filtrarEntrenamientos(
      entrenamientos,
      'superior',
      'Fuerza'
    )

    expect(resultado).toHaveLength(1)

    expect(resultado[0].id).toBe(
      'fuerza-superior'
    )
  })

  test('devuelve un listado vacío cuando no existen coincidencias', () => {
    expect(
      filtrarEntrenamientos(
        entrenamientos,
        'natación',
        'Todas'
      )
    ).toEqual([])
  })
})