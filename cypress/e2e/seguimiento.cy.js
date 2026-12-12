describe('Registro y seguimiento deportivo', () => {
  function registrarEntrenamiento(id) {
    cy.visit(`/#/entrenamientos/${id}`)

    cy.contains(
      'button',
      'Registrar entrenamiento completado'
    ).click()

    cy.location('hash')
      .should('eq', '#/mi-progreso')

    cy.contains('main h1', 'Mi progreso')
      .should('be.visible')
  }

  function comprobarMetricas(sesiones, minutos, calorias) {
    cy.get('[aria-label="Estadísticas de entrenamiento"]')
      .within(() => {
        cy.contains('strong', new RegExp(`^${sesiones}$`))
          .should('be.visible')

        cy.contains('strong', `${minutos} min`)
          .should('be.visible')

        cy.contains('strong', `${calorias} kcal`)
          .should('be.visible')
      })
  }

  it('muestra el historial vacío y las estadísticas iniciales', () => {
    cy.visit('/#/mi-progreso')

    cy.contains('main h1', 'Mi progreso')
      .should('be.visible')

    cy.contains('Aún no tienes entrenamientos registrados')
      .should('be.visible')

    comprobarMetricas(0, 0, 0)

    cy.contains('a', 'Explorar entrenamientos')
      .click()

    cy.location('hash')
      .should('eq', '#/entrenamientos')

    cy.get('main article')
      .should('have.length', 8)
  })

  it('registra diferentes entrenamientos y calcula las estadísticas acumuladas', () => {
    registrarEntrenamiento('fuerza-inferior')

    cy.get('main article')
      .should('have.length', 1)

    comprobarMetricas(1, 60, 320)

    registrarEntrenamiento('fuerza-superior')

    cy.get('main article')
      .should('have.length', 2)

    comprobarMetricas(2, 115, 600)

    cy.contains('main article h3', 'Fuerza de tren inferior')
      .should('be.visible')

    cy.contains('main article h3', 'Fuerza de tren superior')
      .should('be.visible')

    registrarEntrenamiento('resistencia-aerobica')

    cy.get('main article')
      .should('have.length', 3)

    comprobarMetricas(3, 150, 820)
  })

  it('permite registrar sesiones repetidas y conserva el historial después de recargar', () => {
    registrarEntrenamiento('fuerza-inferior')
    registrarEntrenamiento('fuerza-inferior')

    cy.get('main article')
      .should('have.length', 2)

    comprobarMetricas(2, 120, 640)

    cy.reload()

    cy.contains('main h1', 'Mi progreso')
      .should('be.visible')

    cy.get('main article')
      .should('have.length', 2)

    comprobarMetricas(2, 120, 640)

    cy.get('main article')
      .first()
      .contains('a', 'Ver entrenamiento')
      .click()

    cy.location('hash')
      .should('eq', '#/entrenamientos/fuerza-inferior')

    cy.contains('main h1', 'Fuerza de tren inferior')
      .should('be.visible')
  })

  it('permite eliminar registros y conserva el historial vacío después de recargar', () => {
    registrarEntrenamiento('fuerza-inferior')
    registrarEntrenamiento('fuerza-superior')

    comprobarMetricas(2, 115, 600)

    cy.get(
      'button[aria-label="Eliminar registro: Fuerza de tren superior"]'
    ).click()

    cy.get('main article')
      .should('have.length', 1)

    comprobarMetricas(1, 60, 320)

    cy.get(
      'button[aria-label="Eliminar registro: Fuerza de tren inferior"]'
    ).click()

    cy.get('main article')
      .should('not.exist')

    comprobarMetricas(0, 0, 0)

    cy.contains('Aún no tienes entrenamientos registrados')
      .should('be.visible')

    cy.window()
      .its('localStorage')
      .invoke('getItem', 'fitness-shiro-registros')
      .should('eq', '[]')

    cy.reload()

    cy.contains('Aún no tienes entrenamientos registrados')
      .should('be.visible')

    comprobarMetricas(0, 0, 0)
  })
})