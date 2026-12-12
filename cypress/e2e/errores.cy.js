describe('Gestión de errores y recuperación', () => {
  it('gestiona un error HTTP 500 y permite recuperar el catálogo', () => {
    cy.visit('/#/entrenamientos?simular=500')

    cy.get('main [role="alert"]')
      .should(
        'contain.text',
        'No pudimos cargar los entrenamientos'
      )
      .and(
        'contain.text',
        'El servidor respondió con un error HTTP 500.'
      )

    cy.contains('button', 'Reintentar')
      .should('be.visible')
      .and('be.enabled')

    cy.get('main article')
      .should('not.exist')

    cy.contains('nav a', 'Entrenamientos')
      .click()

    cy.location('hash')
      .should('eq', '#/entrenamientos')

    cy.get('main article')
      .should('have.length', 8)

    cy.get('main [role="alert"]')
      .should('not.exist')
  })

  it('gestiona una respuesta JSON inválida', () => {
    cy.visit('/#/entrenamientos?simular=json-invalido')

    cy.get('main [role="alert"]')
      .should(
        'contain.text',
        'El servidor devolvió información JSON inválida.'
      )

    cy.contains('button', 'Reintentar')
      .should('be.visible')

    cy.get('main article')
      .should('not.exist')
  })

  it('gestiona errores de conexión con el servicio REST', () => {
    cy.visit('/#/entrenamientos?simular=red')

    cy.get('main [role="alert"]')
      .should(
        'contain.text',
        'No fue posible conectar con el servicio de entrenamientos.'
      )

    cy.contains('button', 'Reintentar')
      .should('be.visible')

    cy.get('main article')
      .should('not.exist')
  })

  it('gestiona errores GraphQL y permite regresar al catálogo', () => {
    cy.visit('/#/entrenamientos/error-graphql')

    cy.get('main [role="alert"]')
      .should(
        'contain.text',
        'No pudimos consultar el entrenamiento'
      )

    cy.get('main article')
      .should('not.exist')

    cy.contains('a', 'Volver a entrenamientos')
      .click()

    cy.location('hash')
      .should('eq', '#/entrenamientos')

    cy.get('main article')
      .should('have.length', 8)
  })

  it('informa cuando el entrenamiento solicitado no existe', () => {
    cy.visit('/#/entrenamientos/inexistente')

    cy.contains('main h1', 'Entrenamiento no encontrado')
      .should('be.visible')

    cy.contains('El entrenamiento solicitado no está disponible.')
      .should('be.visible')

    cy.get('main article')
      .should('not.exist')

    cy.contains('a', 'Explorar entrenamientos')
      .click()

    cy.location('hash')
      .should('eq', '#/entrenamientos')

    cy.get('main article')
      .should('have.length', 8)
  })

  it('gestiona rutas inexistentes y permite regresar a Inicio', () => {
    cy.visit('/#/ruta-inexistente')

    cy.contains('main', '404')
      .should('be.visible')

    cy.contains(
      'main h1',
      'Fuera de la zona de entrenamiento'
    ).should('be.visible')

    cy.contains('a', 'Volver al inicio')
      .click()

    cy.location('hash')
      .should('eq', '#/')

    cy.contains('main h1', 'Entrena con propósito.')
      .should('be.visible')
  })
})