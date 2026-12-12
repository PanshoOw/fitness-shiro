import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'

import { http, HttpResponse } from 'msw/http'

import { server } from '../../src/mocks/server.js'
import { entrenamientos } from '../../src/mocks/datosEntrenamientos.js'

import Entrenamientos from '../../src/pages/Entrenamientos.jsx'

describe('Página Entrenamientos', () => {
  function renderizarPagina(ruta = '/entrenamientos') {
    return render(
      <MemoryRouter initialEntries={[ruta]}>
        <Entrenamientos />
      </MemoryRouter>
    )
  }

  test('muestra el estado de carga y posteriormente los ocho entrenamientos', async () => {
    renderizarPagina()

    expect(
      screen.getByText(
        'Cargando entrenamientos disponibles...'
      )
    ).toBeInTheDocument()

    expect(
      await screen.findAllByRole(
        'article',
        {},
        { timeout: 3000 }
      )
    ).toHaveLength(8)

    expect(
      screen.getByText(
        'Entrenamientos encontrados: 8'
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Fuerza de tren inferior'
      })
    ).toBeInTheDocument()

    expect(
      screen.queryByText(
        'Cargando entrenamientos disponibles...'
      )
    ).not.toBeInTheDocument()
  })

  test('permite filtrar los entrenamientos por categoría', async () => {
    const usuario = userEvent.setup()

    renderizarPagina()

    const selector = await screen.findByRole(
      'combobox',
      { name: 'Categoría' },
      { timeout: 3000 }
    )

    await usuario.selectOptions(
      selector,
      'Fuerza'
    )

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(2)

    expect(
      screen.getByRole('heading', {
        name: 'Fuerza de tren inferior'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Fuerza de tren superior'
      })
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', {
        name: 'Resistencia aeróbica'
      })
    ).not.toBeInTheDocument()
  })

  test('permite buscar entrenamientos sin distinguir tildes ni mayúsculas', async () => {
    const usuario = userEvent.setup()

    renderizarPagina()

    const buscador = await screen.findByRole(
      'searchbox',
      { name: 'Buscar entrenamiento' },
      { timeout: 3000 }
    )

    await usuario.type(buscador, 'AEROBICA')

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(1)

    expect(
      screen.getByRole('heading', {
        name: 'Resistencia aeróbica'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Entrenamientos encontrados: 1'
      )
    ).toBeInTheDocument()
  })

  test('muestra un estado vacío y permite restablecer los filtros', async () => {
    const usuario = userEvent.setup()

    renderizarPagina()

    const buscador = await screen.findByRole(
      'searchbox',
      { name: 'Buscar entrenamiento' },
      { timeout: 3000 }
    )

    const selector = screen.getByRole('combobox', {
      name: 'Categoría'
    })

    await usuario.selectOptions(selector, 'Fuerza')

    await usuario.type(buscador, 'natacion')

    expect(
      screen.getByRole('heading', {
        name: 'No encontramos entrenamientos'
      })
    ).toBeInTheDocument()

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)

    await usuario.click(
      screen.getByRole('button', {
        name: 'Restablecer búsqueda'
      })
    )

    expect(buscador).toHaveValue('')
    expect(selector).toHaveValue('Todas')

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(8)
  })

  test('gestiona un error REST y permite recuperar el catálogo mediante un reintento', async () => {
    const usuario = userEvent.setup()

    renderizarPagina(
      '/entrenamientos?simular=500'
    )

    const alerta = await screen.findByRole(
      'alert',
      {},
      { timeout: 3000 }
    )

    expect(alerta).toHaveTextContent(
      'No pudimos cargar los entrenamientos'
    )

    expect(alerta).toHaveTextContent(
      'El servidor respondió con un error HTTP 500.'
    )

    server.use(
      http.get('*/api/entrenamientos', () =>
        HttpResponse.json({
          entrenamientos
        })
      )
    )

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar'
      })
    )

    expect(
      await screen.findAllByRole(
        'article',
        {},
        { timeout: 3000 }
      )
    ).toHaveLength(8)

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument()
  })

  test('gestiona correctamente una respuesta REST sin entrenamientos', async () => {
    server.use(
      http.get('*/api/entrenamientos', () =>
        HttpResponse.json({
          entrenamientos: []
        })
      )
    )

    renderizarPagina()

    expect(
      await screen.findByRole(
        'heading',
        { name: 'No encontramos entrenamientos' },
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Entrenamientos encontrados: 0'
      )
    ).toBeInTheDocument()

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)
  })
})