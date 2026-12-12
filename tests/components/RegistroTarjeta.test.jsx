import {
  describe,
  expect,
  jest,
  test
} from '@jest/globals'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'

import RegistroTarjeta from '../../src/components/RegistroTarjeta.jsx'

describe('RegistroTarjeta', () => {
  const registro = {
    id: 'registro-001',
    entrenamientoId: 'fuerza-inferior',
    titulo: 'Fuerza de tren inferior',
    categoria: 'Fuerza',
    duracionMin: 60,
    caloriasQuemadas: 320,
    fecha: '2026-12-12T15:00:00.000Z'
  }

  function renderizarRegistro() {
    const onEliminar = jest.fn()

    render(
      <MemoryRouter>
        <RegistroTarjeta
          registro={registro}
          onEliminar={onEliminar}
        />
      </MemoryRouter>
    )

    return onEliminar
  }

  test('muestra la información del entrenamiento completado', () => {
    renderizarRegistro()

    expect(
      screen.getByRole('heading', {
        name: 'Fuerza de tren inferior'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Fuerza')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Completado')
    ).toBeInTheDocument()

    expect(
      screen.getByText('60 min')
    ).toBeInTheDocument()

    expect(
      screen.getByText('320 kcal')
    ).toBeInTheDocument()
  })

  test('muestra la fecha del registro con información semántica', () => {
    renderizarRegistro()

    const fechaFormateada = new Intl.DateTimeFormat(
      'es-CL',
      {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    ).format(new Date(registro.fecha))

    expect(
      screen.getByText(fechaFormateada)
    ).toHaveAttribute(
      'datetime',
      registro.fecha
    )
  })

  test('permite acceder al entrenamiento original', () => {
    renderizarRegistro()

    expect(
      screen.getByRole('link', {
        name: 'Ver entrenamiento'
      })
    ).toHaveAttribute(
      'href',
      '/entrenamientos/fuerza-inferior'
    )
  })

  test('solicita eliminar el registro mediante su identificador', async () => {
    const usuario = userEvent.setup()
    const onEliminar = renderizarRegistro()

    await usuario.click(
      screen.getByRole('button', {
        name: 'Eliminar registro: Fuerza de tren inferior'
      })
    )

    expect(onEliminar).toHaveBeenCalledTimes(1)

    expect(onEliminar).toHaveBeenCalledWith(
      'registro-001'
    )
  })
})