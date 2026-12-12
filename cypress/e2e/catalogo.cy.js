describe('Catálogo de entrenamientos', () => {
  it('permite navegar desde Inicio y verifica el funcionamiento del Service Worker', () => {
    cy.visit('/')

    cy.contains('main h1', 'Entrena con propósito.')
      .should('be.visible')

    cy.window()
      .its(
        'navigator.serviceWorker.controller.scriptURL',
        { timeout: 15000 }
      )
      .should('include', '/mockServiceWorker.js')

    cy.contains('a', 'Explorar entrenamientos')
      .click()

    cy.location('hash')
      .should('eq', '#/entrenamientos')

    cy.get('main article')
      .should('have.length', 8)

    cy.contains('Entrenamientos encontrados: 8')
      .should('be.visible')

    cy.contains('nav a', 'Entrenamientos')
      .should('have.attr', 'aria-current', 'page')
  })

  it('permite combinar la búsqueda y el filtro por categoría', () => {
    cy.visit('/#/entrenamientos')

    cy.get('main article')
      .should('have.length', 8)

    cy.get('#categoria-entrenamiento')
      .select('Fuerza')

    cy.get('main article')
      .should('have.length', 2)

    cy.get('#buscar-entrenamiento')
      .type('superior')

    cy.get('main article')
      .should('have.length', 1)

    cy.contains('main article h2', 'Fuerza de tren superior')
      .should('be.visible')

    cy.contains('Entrenamientos encontrados: 1')
      .should('be.visible')

    cy.contains('button', 'Limpiar filtros')
      .click()

    cy.get('#buscar-entrenamiento')
      .should('have.value', '')

    cy.get('#categoria-entrenamiento')
      .should('have.value', 'Todas')

    cy.get('main article')
      .should('have.length', 8)

    cy.get('#buscar-entrenamiento')
      .type('AEROBICA')

    cy.get('main article')
      .should('have.length', 1)

    cy.contains('main article h2', 'Resistencia aeróbica')
      .should('be.visible')
  })

  it('informa cuando no existen coincidencias y permite restablecer la búsqueda', () => {
    cy.visit('/#/entrenamientos')

    cy.get('main article')
      .should('have.length', 8)

    cy.get('#buscar-entrenamiento')
      .type('natacion')

    cy.contains('No encontramos entrenamientos')
      .should('be.visible')

    cy.contains('Entrenamientos encontrados: 0')
      .should('be.visible')

    cy.get('main article')
      .should('not.exist')

    cy.contains('button', 'Restablecer búsqueda')
      .click()

    cy.get('#buscar-entrenamiento')
      .should('have.value', '')

    cy.get('main article')
      .should('have.length', 8)
  })

  it('consulta el detalle mediante GraphQL y permite regresar al catálogo', () => {
    cy.visit('/#/entrenamientos')

    cy.get(
      'a[aria-label="Ver entrenamiento: Fuerza de tren inferior"]'
    ).click()

    cy.location('hash')
      .should('eq', '#/entrenamientos/fuerza-inferior')

    cy.contains('main h1', 'Fuerza de tren inferior')
      .should('be.visible')

    cy.contains('60 min')
      .should('be.visible')

    cy.contains('320 kcal')
      .should('be.visible')

    cy.contains('Plan de entrenamiento')
      .should('be.visible')

    cy.get('main article')
      .should('have.length', 4)

    cy.contains('main article h3', 'Sentadilla trasera')
      .should('be.visible')

    cy.contains('main article h3', 'Sentadilla búlgara')
      .should('be.visible')

    cy.contains('main article h3', 'Hip thrust')
      .should('be.visible')

    cy.contains('main article h3', 'Curl femoral')
      .should('be.visible')

    cy.contains('a', 'Volver a entrenamientos')
      .click()

    cy.location('hash')
      .should('eq', '#/entrenamientos')

    cy.get('main article')
      .should('have.length', 8)
  })
})