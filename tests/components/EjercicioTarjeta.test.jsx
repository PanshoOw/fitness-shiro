import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'

import EjercicioTarjeta from '../../src/components/EjercicioTarjeta.jsx'

describe('EjercicioTarjeta', () => {
  const ejercicio = {
    id: 'sentadilla',
    nombre: 'Sentadilla trasera',
    series: 4,
    repeticiones: '6',
    descansoSeg: 180
  }

  test('muestra el nombre y la información del ejercicio', () => {
    render(
      <EjercicioTarjeta
        ejercicio={ejercicio}
        posicion={1}
      />
    )

    expect(
      screen.getByRole('heading', {
        name: 'Sentadilla trasera'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Series')
    ).toBeInTheDocument()

    expect(
      screen.getByText('4')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Repeticiones')
    ).toBeInTheDocument()

    expect(
      screen.getByText('6')
    ).toBeInTheDocument()

    expect(
      screen.getByText('180 s')
    ).toBeInTheDocument()
  })

  test('formatea la posición del ejercicio con dos dígitos', () => {
    render(
      <EjercicioTarjeta
        ejercicio={ejercicio}
        posicion={3}
      />
    )

    const numero = screen.getByText('03')

    expect(numero).toBeInTheDocument()

    expect(numero).toHaveAttribute(
      'aria-hidden',
      'true'
    )
  })

  test('permite representar ejercicios prescritos mediante tiempo', () => {
    const ejercicioIsometrico = {
      id: 'plancha',
      nombre: 'Plancha frontal',
      series: 3,
      repeticiones: '30 segundos',
      descansoSeg: 45
    }

    render(
      <EjercicioTarjeta
        ejercicio={ejercicioIsometrico}
        posicion={1}
      />
    )

    expect(
      screen.getByRole('heading', {
        name: 'Plancha frontal'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText('30 segundos')
    ).toBeInTheDocument()

    expect(
      screen.getByText('45 s')
    ).toBeInTheDocument()
  })
})