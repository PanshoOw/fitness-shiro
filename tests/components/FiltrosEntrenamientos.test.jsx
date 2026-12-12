import {
  describe,
  expect,
  jest,
  test
} from '@jest/globals'

import {
  fireEvent,
  render,
  screen
} from '@testing-library/react'

import userEvent from '@testing-library/user-event'

import FiltrosEntrenamientos from '../../src/components/FiltrosEntrenamientos.jsx'

describe('FiltrosEntrenamientos', () => {
  function renderizarFiltros(propiedades = {}) {
    const acciones = {
      onBusquedaChange: jest.fn(),
      onCategoriaChange: jest.fn(),
      onLimpiar: jest.fn()
    }

    render(
      <FiltrosEntrenamientos
        busqueda=""
        categoria="Todas"
        categorias={['Fuerza', 'Cardio', 'Movilidad']}
        {...acciones}
        {...propiedades}
      />
    )

    return acciones
  }

  test('muestra los controles y las categorías disponibles', () => {
    renderizarFiltros()

    expect(
      screen.getByRole('searchbox', {
        name: 'Buscar entrenamiento'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('combobox', {
        name: 'Categoría'
      })
    ).toHaveValue('Todas')

    expect(
      screen.getAllByRole('option')
    ).toHaveLength(4)

    expect(
      screen.getByRole('option', {
        name: 'Fuerza'
      })
    ).toBeInTheDocument()
  })

  test('notifica los cambios en el término de búsqueda', () => {
    const acciones = renderizarFiltros()

    fireEvent.change(
      screen.getByRole('searchbox', {
        name: 'Buscar entrenamiento'
      }),
      {
        target: {
          value: 'fuerza'
        }
      }
    )

    expect(
      acciones.onBusquedaChange
    ).toHaveBeenCalledTimes(1)

    expect(
      acciones.onBusquedaChange
    ).toHaveBeenCalledWith('fuerza')
  })

  test('notifica los cambios en la categoría seleccionada', () => {
    const acciones = renderizarFiltros()

    fireEvent.change(
      screen.getByRole('combobox', {
        name: 'Categoría'
      }),
      {
        target: {
          value: 'Cardio'
        }
      }
    )

    expect(
      acciones.onCategoriaChange
    ).toHaveBeenCalledWith('Cardio')
  })

  test('ejecuta la acción para limpiar los filtros', async () => {
    const usuario = userEvent.setup()

    const acciones = renderizarFiltros({
      busqueda: 'sentadilla',
      categoria: 'Fuerza'
    })

    await usuario.click(
      screen.getByRole('button', {
        name: 'Limpiar filtros'
      })
    )

    expect(
      acciones.onLimpiar
    ).toHaveBeenCalledTimes(1)
  })

  test('representa correctamente los valores recibidos mediante propiedades', () => {
    renderizarFiltros({
      busqueda: 'movilidad',
      categoria: 'Movilidad'
    })

    expect(
      screen.getByRole('searchbox', {
        name: 'Buscar entrenamiento'
      })
    ).toHaveValue('movilidad')

    expect(
      screen.getByRole('combobox', {
        name: 'Categoría'
      })
    ).toHaveValue('Movilidad')
  })
})