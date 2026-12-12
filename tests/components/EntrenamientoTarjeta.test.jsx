import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'

import EntrenamientoTarjeta from '../../src/components/EntrenamientoTarjeta.jsx'

describe('EntrenamientoTarjeta', () => {
  const entrenamiento = {
    id: 'fuerza-inferior',
    titulo: 'Fuerza de tren inferior',
    categoria: 'Fuerza',
    duracionMin: 60,
    nivel: 'Intermedio',
    descripcion: 'Desarrolla la fuerza del tren inferior.'
  }

  function renderizarTarjeta() {
    return render(
      <MemoryRouter>
        <EntrenamientoTarjeta
          entrenamiento={entrenamiento}
        />
      </MemoryRouter>
    )
  }

  test('muestra el título y la descripción del entrenamiento', () => {
    renderizarTarjeta()

    expect(
      screen.getByRole('heading', {
        name: entrenamiento.titulo
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText(entrenamiento.descripcion)
    ).toBeInTheDocument()
  })

  test('muestra la categoría, el nivel y la duración', () => {
    renderizarTarjeta()

    expect(
      screen.getByText('Fuerza')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Intermedio')
    ).toBeInTheDocument()

    expect(
      screen.getByText('60 min')
    ).toBeInTheDocument()
  })

  test('genera un enlace accesible hacia el detalle del entrenamiento', () => {
    renderizarTarjeta()

    const enlace = screen.getByRole('link', {
      name: 'Ver entrenamiento: Fuerza de tren inferior'
    })

    expect(enlace).toBeInTheDocument()

    expect(enlace).toHaveAttribute(
      'href',
      '/entrenamientos/fuerza-inferior'
    )
  })
})