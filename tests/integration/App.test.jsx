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
import { ApolloProvider } from '@apollo/client/react'

import { apolloClient } from '../../src/graphql/apolloClient.js'
import SeguimientoProvider from '../../src/context/SeguimientoProvider.jsx'

import App from '../../src/App.jsx'

describe('Navegación de Fitness Shiro', () => {
  beforeEach(() => {
    globalThis.localStorage.clear()
  })

  function renderizarAplicacion(ruta = '/') {
    return render(
      <ApolloProvider client={apolloClient}>
        <SeguimientoProvider>
          <MemoryRouter initialEntries={[ruta]}>
            <App />
          </MemoryRouter>
        </SeguimientoProvider>
      </ApolloProvider>
    )
  }

  function obtenerNavegacion() {
    return within(
      screen.getByRole('navigation', {
        name: 'Navegación principal'
      })
    )
  }

  test('muestra la página de inicio y los elementos principales de la aplicación', () => {
    renderizarAplicacion()

    expect(
      screen.getByRole('heading', {
        name: 'Entrena con propósito.'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Entrena de manera inteligente'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('banner')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('main')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('contentinfo')
    ).toBeInTheDocument()

    const navegacion = obtenerNavegacion()

    expect(
      navegacion.getAllByRole('link')
    ).toHaveLength(3)

    expect(
      navegacion.getByRole('link', {
        name: 'Inicio'
      })
    ).toHaveAttribute('aria-current', 'page')

    expect(
      navegacion.getByRole('link', {
        name: 'Entrenamientos'
      })
    ).not.toHaveAttribute('aria-current')
  })

  test('permite navegar desde Inicio hasta el catálogo de entrenamientos', async () => {
    const usuario = userEvent.setup()

    renderizarAplicacion()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Explorar entrenamientos'
      })
    )

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Fuerza de tren inferior' },
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(8)

    const navegacion = obtenerNavegacion()

    expect(
      navegacion.getByRole('link', {
        name: 'Entrenamientos'
      })
    ).toHaveAttribute('aria-current', 'page')

    expect(
      navegacion.getByRole('link', {
        name: 'Inicio'
      })
    ).not.toHaveAttribute('aria-current')
  })

  test('permite acceder al detalle de un entrenamiento y regresar al catálogo', async () => {
    const usuario = userEvent.setup()

    renderizarAplicacion('/entrenamientos')

    const enlace = await screen.findByRole(
      'link',
      { name: 'Ver entrenamiento: Fuerza de tren inferior' },
      { timeout: 3000 }
    )

    await usuario.click(enlace)

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Plan de entrenamiento' },
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Sentadilla trasera'
      })
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(4)

    await usuario.click(
      screen.getByRole('link', {
        name: /Volver a entrenamientos/i
      })
    )

    expect(
      await screen.findAllByRole(
        'article',
        {},
        { timeout: 3000 }
      )
    ).toHaveLength(8)
  })

  test('permite acceder a Mi progreso mediante la navegación principal', async () => {
    const usuario = userEvent.setup()

    renderizarAplicacion()

    const navegacion = obtenerNavegacion()

    await usuario.click(
      navegacion.getByRole('link', {
        name: 'Mi progreso'
      })
    )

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

    expect(
      navegacion.getByRole('link', {
        name: 'Mi progreso'
      })
    ).toHaveAttribute('aria-current', 'page')
  })

  test('muestra la página 404 y permite regresar al inicio', async () => {
    const usuario = userEvent.setup()

    renderizarAplicacion('/ruta-inexistente')

    expect(
      screen.getByText('404')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Fuera de la zona de entrenamiento'
      })
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver al inicio'
      })
    )

    expect(
      screen.getByRole('heading', {
        name: 'Entrena con propósito.'
      })
    ).toBeInTheDocument()

    expect(
      screen.queryByText('404')
    ).not.toBeInTheDocument()
  })
})