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

import {
  MemoryRouter,
  Routes,
  Route
} from 'react-router'

import {
  ApolloClient,
  HttpLink,
  InMemoryCache
} from '@apollo/client'

import { ApolloProvider } from '@apollo/client/react'

import { construirUrlApi } from '../../src/utils/urlApi.js'

import SeguimientoProvider from '../../src/context/SeguimientoProvider.jsx'
import DetalleEntrenamiento from '../../src/pages/DetalleEntrenamiento.jsx'
import MiProgreso from '../../src/pages/MiProgreso.jsx'

describe('Página DetalleEntrenamiento', () => {
  beforeEach(() => {
    globalThis.localStorage.clear()
  })

  function renderizarPagina(id = 'fuerza-inferior') {
    const cliente = new ApolloClient({
      link: new HttpLink({
        uri: construirUrlApi('graphql')
      }),
      cache: new InMemoryCache()
    })

    return render(
      <ApolloProvider client={cliente}>
        <SeguimientoProvider>
          <MemoryRouter
            initialEntries={[`/entrenamientos/${id}`]}
          >
            <Routes>
              <Route
                path="/entrenamientos/:id"
                element={<DetalleEntrenamiento />}
              />

              <Route
                path="/mi-progreso"
                element={<MiProgreso />}
              />
            </Routes>
          </MemoryRouter>
        </SeguimientoProvider>
      </ApolloProvider>
    )
  }

  test('muestra el estado de carga y los detalles obtenidos mediante GraphQL', async () => {
    renderizarPagina()

    expect(
      screen.getByText(
        'Consultando detalles del entrenamiento...'
      )
    ).toBeInTheDocument()

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Fuerza de tren inferior' },
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(
      screen.getByText('60 min')
    ).toBeInTheDocument()

    expect(
      screen.getByText('320 kcal')
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(4)

    expect(
      screen.getByRole('heading', {
        name: 'Sentadilla trasera'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Sentadilla búlgara'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Hip thrust'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Curl femoral'
      })
    ).toBeInTheDocument()
  })

  test('gestiona una respuesta GraphQL con errores', async () => {
    renderizarPagina('error-graphql')

    const alerta = await screen.findByRole(
      'alert',
      {},
      { timeout: 3000 }
    )

    expect(alerta).toHaveTextContent(
      'No pudimos consultar el entrenamiento'
    )

    expect(
      screen.getByRole('link', {
        name: 'Volver a entrenamientos'
      })
    ).toHaveAttribute(
      'href',
      '/entrenamientos'
    )

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)
  })

  test('informa cuando el entrenamiento solicitado no existe', async () => {
    renderizarPagina('inexistente')

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Entrenamiento no encontrado' },
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: 'Explorar entrenamientos'
      })
    ).toHaveAttribute(
      'href',
      '/entrenamientos'
    )

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)
  })

  test('registra el entrenamiento completado y navega hacia Mi progreso', async () => {
    const usuario = userEvent.setup()

    renderizarPagina()

    const boton = await screen.findByRole(
      'button',
      { name: 'Registrar entrenamiento completado' },
      { timeout: 3000 }
    )

    await usuario.click(boton)

    expect(
      screen.getByRole('heading', {
        name: 'Mi progreso'
      })
    ).toBeInTheDocument()

    const registro = screen.getByRole('article')

    expect(
      within(registro).getByRole('heading', {
        name: 'Fuerza de tren inferior'
      })
    ).toBeInTheDocument()

    expect(
      within(registro).getByText('Completado')
    ).toBeInTheDocument()

    const metricas = within(
      screen.getByLabelText(
        'Estadísticas de entrenamiento'
      )
    )

    expect(
      metricas.getByText('1', { exact: true })
    ).toBeInTheDocument()

    expect(
      metricas.getByText('60 min')
    ).toBeInTheDocument()

    expect(
      metricas.getByText('320 kcal')
    ).toBeInTheDocument()

    const registros = JSON.parse(
      globalThis.localStorage.getItem(
        'fitness-shiro-registros'
      )
    )

    expect(registros).toHaveLength(1)

    expect(registros[0]).toMatchObject({
      entrenamientoId: 'fuerza-inferior',
      titulo: 'Fuerza de tren inferior',
      duracionMin: 60,
      caloriasQuemadas: 320
    })
  })
})