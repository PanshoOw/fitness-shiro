import {
  beforeEach,
  describe,
  expect,
  test
} from '@jest/globals'

import {
  render,
  screen,
  within
} from '@testing-library/react'

import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'

import SeguimientoProvider from '../../src/context/SeguimientoProvider.jsx'
import MiProgreso from '../../src/pages/MiProgreso.jsx'

describe('Página MiProgreso', () => {
  const clave = 'fitness-shiro-registros'

  const registros = [
    {
      id: 'registro-001',
      entrenamientoId: 'fuerza-inferior',
      titulo: 'Fuerza de tren inferior',
      categoria: 'Fuerza',
      duracionMin: 60,
      caloriasQuemadas: 320,
      fecha: '2026-12-12T15:00:00.000Z'
    },
    {
      id: 'registro-002',
      entrenamientoId: 'fuerza-superior',
      titulo: 'Fuerza de tren superior',
      categoria: 'Fuerza',
      duracionMin: 55,
      caloriasQuemadas: 280,
      fecha: '2026-12-12T16:00:00.000Z'
    }
  ]

  beforeEach(() => {
    globalThis.localStorage.clear()
  })

  function renderizarPagina() {
    return render(
      <MemoryRouter>
        <SeguimientoProvider>
          <MiProgreso />
        </SeguimientoProvider>
      </MemoryRouter>
    )
  }

  function obtenerMetricas() {
    return within(
      screen.getByLabelText(
        'Estadísticas de entrenamiento'
      )
    )
  }

  test('muestra el historial vacío y las estadísticas en cero', () => {
    renderizarPagina()

    expect(
      screen.getByRole('heading', {
        name: 'Mi progreso'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Aún no tienes entrenamientos registrados'
      })
    ).toBeInTheDocument()

    const metricas = obtenerMetricas()

    expect(
      metricas.getByText('0', { exact: true })
    ).toBeInTheDocument()

    expect(
      metricas.getByText('0 min')
    ).toBeInTheDocument()

    expect(
      metricas.getByText('0 kcal')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: 'Explorar entrenamientos'
      })
    ).toHaveAttribute(
      'href',
      '/entrenamientos'
    )
  })

  test('muestra el historial almacenado y permite eliminar registros actualizando las estadísticas', async () => {
    const usuario = userEvent.setup()

    globalThis.localStorage.setItem(
      clave,
      JSON.stringify(registros)
    )

    renderizarPagina()

    const metricas = obtenerMetricas()

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(2)

    expect(
      metricas.getByText('2', { exact: true })
    ).toBeInTheDocument()

    expect(
      metricas.getByText('115 min')
    ).toBeInTheDocument()

    expect(
      metricas.getByText('600 kcal')
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('button', {
        name: 'Eliminar registro: Fuerza de tren superior'
      })
    )

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(1)

    expect(
      screen.queryByRole('heading', {
        name: 'Fuerza de tren superior'
      })
    ).not.toBeInTheDocument()

    expect(
      metricas.getByText('1', { exact: true })
    ).toBeInTheDocument()

    expect(
      metricas.getByText('60 min')
    ).toBeInTheDocument()

    expect(
      metricas.getByText('320 kcal')
    ).toBeInTheDocument()

    expect(
      JSON.parse(
        globalThis.localStorage.getItem(clave)
      )
    ).toEqual([registros[0]])

    await usuario.click(
      screen.getByRole('button', {
        name: 'Eliminar registro: Fuerza de tren inferior'
      })
    )

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)

    expect(
      screen.getByRole('heading', {
        name: 'Aún no tienes entrenamientos registrados'
      })
    ).toBeInTheDocument()

    expect(
      metricas.getByText('0', { exact: true })
    ).toBeInTheDocument()

    expect(
      metricas.getByText('0 min')
    ).toBeInTheDocument()

    expect(
      metricas.getByText('0 kcal')
    ).toBeInTheDocument()

    expect(
      JSON.parse(
        globalThis.localStorage.getItem(clave)
      )
    ).toEqual([])
  })

  test('informa al usuario cuando ocurre un error de persistencia', () => {
    globalThis.localStorage.setItem(
      clave,
      '{ json incorrecto'
    )

    renderizarPagina()

    expect(
      screen.getByRole('alert')
    ).toHaveTextContent(
      'No fue posible recuperar el historial de entrenamientos.'
    )

    expect(
      screen.getByRole('heading', {
        name: 'Aún no tienes entrenamientos registrados'
      })
    ).toBeInTheDocument()

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)
  })
})