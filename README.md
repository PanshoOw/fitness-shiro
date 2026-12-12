# 🏋️ Fitness Shiro

### Entrena con propósito.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=black)
![GraphQL](https://img.shields.io/badge/GraphQL-API-E10098?logo=graphql)
![Apollo Client](https://img.shields.io/badge/Apollo_Client-4-311C87?logo=apollographql)
![Jest](https://img.shields.io/badge/Jest-65_tests-C21325?logo=jest)
![Cypress](https://img.shields.io/badge/Cypress-14_tests-17202C?logo=cypress)
![Coverage](https://img.shields.io/badge/Coverage-97.24%25-brightgreen)
![ESLint](https://img.shields.io/badge/ESLint-Validated-4B32C3?logo=eslint)
![CI/CD](https://github.com/PanshoOw/fitness-shiro/actions/workflows/ci-cd.yml/badge.svg)

Plataforma web de entrenamiento y seguimiento deportivo desarrollada con React,
orientada a la consulta de planes de entrenamiento, el registro de sesiones
completadas y la visualización del progreso deportivo individual.

El proyecto integra servicios REST y GraphQL simulados mediante Mock Service
Worker (MSW), gestión de estado global con Context API, persistencia mediante
localStorage y una estrategia de aseguramiento de calidad basada en pruebas
unitarias, de integración y End-to-End.

---

## 🌐 Aplicación desplegada

- **Aplicación:** https://panshoow.github.io/fitness-shiro/
- **Repositorio:** https://github.com/PanshoOw/fitness-shiro
- **Integración continua:** https://github.com/PanshoOw/fitness-shiro/actions

![Página de inicio](evidencias/01-pagina-inicio.png)

---

## 📚 Contexto académico

| Información | Detalle |
|---|---|
| Institución | Duoc UC |
| Carrera | Analista Programador |
| Asignatura | Desarrollo Frontend II |
| Sigla | PFY2202 |
| Actividad | Evaluación sumativa |
| Semana | 8 |
| Unidad | Desarrollo de componentes frontend con calidad en el código |
| Año | 2026 |
| Autor | PanshoOw |

---

## 🎯 Objetivo del proyecto

Desarrollar una aplicación frontend funcional, modular y mantenible que permita
consultar entrenamientos deportivos, visualizar sus detalles y registrar
sesiones completadas, aplicando buenas prácticas de desarrollo de software y
aseguramiento de calidad.

### Objetivos específicos

- Construir componentes React reutilizables.
- Implementar navegación mediante React Router.
- Consumir un catálogo de entrenamientos mediante una API REST.
- Consultar información detallada mediante GraphQL y Apollo Client.
- Simular servicios backend mediante MSW.
- Gestionar el estado global mediante Context API.
- Implementar persistencia local de los registros deportivos.
- Gestionar estados de carga, errores y ausencia de información.
- Implementar pruebas unitarias y de integración.
- Verificar los principales flujos mediante pruebas End-to-End.
- Superar los requisitos académicos de cobertura.
- Automatizar las verificaciones de calidad y el despliegue mediante GitHub Actions.

---

## ✨ Funcionalidades

### Catálogo de entrenamientos

- Visualización de ocho planes de entrenamiento.
- Clasificación en siete categorías deportivas.
- Tres niveles de dificultad.
- Búsqueda dinámica por nombre.
- Búsqueda independiente de mayúsculas, minúsculas y tildes.
- Filtrado por categoría.
- Combinación de búsqueda y filtros.
- Restablecimiento de filtros.
- Gestión de estados de carga, error y ausencia de resultados.

### Detalle de entrenamientos

- Consulta individual mediante GraphQL.
- Descripción del entrenamiento.
- Categoría y nivel de dificultad.
- Duración estimada.
- Gasto calórico estimado.
- Listado de ejercicios.
- Series, repeticiones y descansos.
- Registro de entrenamientos completados.

### Seguimiento deportivo

- Registro individual de sesiones completadas.
- Historial de entrenamientos.
- Identificadores únicos por sesión.
- Registro de múltiples sesiones del mismo entrenamiento.
- Fecha y hora de realización.
- Contabilización de sesiones completadas.
- Cálculo del tiempo estimado acumulado.
- Cálculo de calorías estimadas acumuladas.
- Eliminación individual de registros.
- Actualización automática de estadísticas.
- Persistencia mediante localStorage.
- Recuperación ante errores de almacenamiento.

### Experiencia de usuario

- Diseño responsive.
- Identidad visual deportiva.
- Navegación mediante rutas dinámicas.
- Identificación semántica de rutas activas.
- Controles de formulario con etiquetas accesibles.
- Indicadores de carga.
- Mensajes de error.
- Estados vacíos.
- Página 404 personalizada.
- Formato de fechas según la configuración regional es-CL.
- Consideración de las preferencias de movimiento reducido.

---

## 🏃 Catálogo deportivo

Fitness Shiro dispone de ocho planes de entrenamiento orientados al desarrollo
de distintas capacidades físicas.

| Entrenamiento | Categoría | Nivel | Duración | Calorías estimadas |
|---|---|---|---:|---:|
| Fuerza de tren inferior | Fuerza | Intermedio | 60 min | 320 kcal |
| Fuerza de tren superior | Fuerza | Intermedio | 55 min | 280 kcal |
| Potencia y explosividad | Potencia | Avanzado | 40 min | 240 kcal |
| Resistencia aeróbica | Cardio | Principiante | 35 min | 220 kcal |
| Resistencia intermitente | HIIT | Avanzado | 30 min | 300 kcal |
| Agilidad y velocidad | Agilidad | Intermedio | 40 min | 260 kcal |
| Estabilidad y fortalecimiento del core | Core | Principiante | 25 min | 120 kcal |
| Movilidad y control articular | Movilidad | Principiante | 20 min | 80 kcal |

> La duración y el gasto energético corresponden a estimaciones referenciales.
> El gasto energético real depende de las características individuales y de la
> intensidad del entrenamiento.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Responsabilidad |
|---|---|
| React 19 | Construcción de interfaces y componentes. |
| JavaScript | Implementación de la lógica de la aplicación. |
| HTML5 | Estructura semántica y accesibilidad. |
| CSS3 | Identidad visual y diseño responsive. |
| Vite 8 | Servidor de desarrollo y compilación. |
| React Router | Navegación y rutas dinámicas. |
| Context API | Gestión del estado global. |
| localStorage | Persistencia de registros deportivos. |
| REST | Consulta del catálogo de entrenamientos. |
| GraphQL | Consulta de información detallada. |
| Apollo Client 4 | Gestión de consultas y caché GraphQL. |
| MSW 3 | Simulación de servicios backend. |
| Jest 30 | Pruebas unitarias y de integración. |
| React Testing Library | Pruebas de componentes e interacciones. |
| Cypress 16 | Pruebas End-to-End. |
| ESLint 10 | Análisis estático del código. |
| SonarQube | Revisión de calidad y mantenibilidad del código. |
| Git | Control de versiones. |
| GitHub Actions | Integración y despliegue continuos. |
| GitHub Pages | Alojamiento de la aplicación. |

---

## 🏗️ Arquitectura

El proyecto utiliza una arquitectura frontend modular con separación de
responsabilidades entre presentación, servicios, gestión de estado,
persistencia y simulación de servicios backend.

```mermaid
flowchart TD
    U[Usuario] --> R[React Router]

    R --> I[Inicio]
    R --> C[Catálogo]
    R --> D[Detalle de entrenamiento]
    R --> P[Mi progreso]

    C --> S[Servicio REST]
    D --> A[Apollo Client]

    S --> M[Mock Service Worker]
    A --> M

    M --> REST[Handlers REST]
    M --> GQL[Handlers GraphQL]

    REST --> DATA[Datos simulados]
    GQL --> DATA

    D --> CTX[Context API]
    P --> CTX

    CTX --> UT[Utilidades de seguimiento]
    UT --> LS[localStorage]
```

### Separación de responsabilidades

| Módulo | Responsabilidad |
|---|---|
| components | Componentes reutilizables de presentación. |
| pages | Vistas principales de la aplicación. |
| services | Comunicación mediante REST. |
| graphql | Consultas GraphQL y configuración de Apollo Client. |
| mocks | Datos simulados y handlers REST y GraphQL. |
| context | Proveedor y estado global de seguimiento. |
| hooks | Hooks personalizados. |
| utils | Funciones auxiliares y lógica reutilizable. |
| tests | Pruebas unitarias y de integración. |
| cypress | Pruebas End-to-End. |
| evidencias | Evidencias funcionales y técnicas. |

---

## 📁 Estructura del proyecto

```text
fitness-shiro/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── cypress/
│   └── e2e/
│       ├── catalogo.cy.js
│       ├── errores.cy.js
│       └── seguimiento.cy.js
├── evidencias/
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── components/
│   │   ├── BarraNavegacion.jsx
│   │   ├── EjercicioTarjeta.jsx
│   │   ├── EntrenamientoTarjeta.jsx
│   │   ├── FiltrosEntrenamientos.jsx
│   │   └── RegistroTarjeta.jsx
│   ├── context/
│   │   ├── SeguimientoContext.js
│   │   └── SeguimientoProvider.jsx
│   ├── graphql/
│   │   ├── apolloClient.js
│   │   └── consultas.js
│   ├── hooks/
│   │   └── useSeguimiento.js
│   ├── mocks/
│   │   ├── browser.js
│   │   ├── datosEntrenamientos.js
│   │   ├── graphqlHandlers.js
│   │   ├── handlers.js
│   │   └── server.js
│   ├── pages/
│   │   ├── DetalleEntrenamiento.jsx
│   │   ├── Entrenamientos.jsx
│   │   ├── Inicio.jsx
│   │   ├── MiProgreso.jsx
│   │   └── PaginaNoEncontrada.jsx
│   ├── services/
│   │   └── entrenamientosService.js
│   ├── utils/
│   │   ├── filtrarEntrenamientos.js
│   │   ├── seguimiento.js
│   │   └── urlApi.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── integration/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── setup.js
│   └── styleMock.js
├── .gitignore
├── cypress.config.js
├── eslint.config.js
├── index.html
├── jest.config.js
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

---

## 🔌 Integración REST

El catálogo de entrenamientos se obtiene mediante una solicitud HTTP GET,
interceptada por Mock Service Worker.

### Endpoint

```http
GET /api/entrenamientos
```

### Ejemplo de respuesta

```json
{
  "entrenamientos": [
    {
      "id": "fuerza-inferior",
      "titulo": "Fuerza de tren inferior",
      "categoria": "Fuerza",
      "duracionMin": 60,
      "nivel": "Intermedio",
      "descripcion": "Descripción del entrenamiento."
    }
  ]
}
```

La respuesta anterior es un ejemplo simplificado de la estructura utilizada.

### Responsabilidades del servicio REST

- Construcción de URLs según el entorno de ejecución.
- Solicitudes mediante Fetch API.
- Validación de códigos HTTP.
- Procesamiento de respuestas JSON.
- Validación de la estructura de los datos.
- Gestión de errores de conexión.
- Cancelación de solicitudes mediante AbortController.

### Evidencia del catálogo

![Catálogo REST](evidencias/02-catalogo-rest.png)

### Evidencia del filtrado

![Filtro de entrenamientos](evidencias/03-filtro-entrenamientos.png)

---

## 🔷 Integración GraphQL

La información detallada de cada entrenamiento se obtiene mediante GraphQL,
utilizando Apollo Client.

### Endpoint

```http
POST /graphql
```

### Consulta

```graphql
query ObtenerDetalleEntrenamiento($entrenamientoId: ID!) {
  entrenamiento(entrenamientoId: $entrenamientoId) {
    id
    titulo
    categoria
    duracionMin
    nivel
    descripcion
    caloriasQuemadas
    ejercicios {
      id
      nombre
      series
      repeticiones
      descansoSeg
    }
  }
}
```

### Variables

```json
{
  "entrenamientoId": "fuerza-inferior"
}
```

Apollo Client permite gestionar la ejecución de consultas, la caché y los
estados de carga y error asociados a las solicitudes GraphQL.

### Evidencia del detalle

![Detalle GraphQL](evidencias/04-detalle-graphql.png)

---

## 🔄 Simulación de servicios mediante MSW

Mock Service Worker permite simular los servicios REST y GraphQL sin depender
de un servidor backend externo.

Se utilizan dos configuraciones:

| Entorno | Implementación |
|---|---|
| Navegador | setupWorker |
| Jest | setupServer |

Ambos entornos reutilizan los mismos handlers y datos simulados, proporcionando
consistencia entre la aplicación y las pruebas automatizadas.

La aplicación inicializa MSW antes de renderizar React, evitando que las
primeras solicitudes se ejecuten antes de que esté disponible la infraestructura
de simulación.

### Escenarios de error disponibles

Con el servidor de desarrollo ejecutándose, pueden comprobarse manualmente
los siguientes escenarios:

| Escenario | Ruta |
|---|---|
| Error HTTP 500 | `/#/entrenamientos?simular=500` |
| JSON inválido | `/#/entrenamientos?simular=json-invalido` |
| Error de conexión | `/#/entrenamientos?simular=red` |
| Error GraphQL | `/#/entrenamientos/error-graphql` |
| Entrenamiento inexistente | `/#/entrenamientos/inexistente` |
| Ruta inexistente | `/#/ruta-inexistente` |

---

## 💾 Gestión del estado y persistencia

El sistema de seguimiento utiliza Context API y un hook personalizado
denominado useSeguimiento.

### Responsabilidades

- Recuperar los registros almacenados.
- Registrar entrenamientos completados.
- Eliminar registros.
- Calcular estadísticas acumuladas.
- Validar la estructura de los registros.
- Gestionar errores de persistencia.
- Compartir información entre las páginas de la aplicación.

El proveedor utiliza useMemo y useCallback para mantener referencias estables
cuando sus dependencias no cambian.

### Clave de almacenamiento

```text
fitness-shiro-registros
```

### Estructura de un registro

```json
{
  "id": "identificador-unico",
  "entrenamientoId": "fuerza-inferior",
  "titulo": "Fuerza de tren inferior",
  "categoria": "Fuerza",
  "duracionMin": 60,
  "caloriasQuemadas": 320,
  "fecha": "2026-12-12T15:00:00.000Z"
}
```

Cada registro dispone de un identificador único generado mediante
crypto.randomUUID(), permitiendo registrar varias sesiones de un mismo
entrenamiento sin sobrescribir los registros anteriores.

Las estadísticas se calculan dinámicamente a partir del historial y no se
almacenan de forma independiente, evitando redundancia e inconsistencias.

### Registro de entrenamiento

![Registro de entrenamiento](evidencias/05-registro-entrenamiento.png)

### Historial y estadísticas

![Mi progreso](evidencias/06-mi-progreso.png)

### Persistencia local

![Persistencia mediante localStorage](evidencias/07-persistencia-local.png)

### Estado vacío

![Historial vacío](evidencias/08-progreso-vacio.png)

---

## 🚀 Instalación y ejecución local

### Requisitos

- Node.js 24.
- npm.
- Git.
- Navegador compatible con Service Workers.
- Microsoft Edge, si se desea reproducir las pruebas E2E en ese navegador.

### 1. Clonar el repositorio

```bash
git clone https://github.com/PanshoOw/fitness-shiro.git
```

### 2. Acceder al directorio

```bash
cd fitness-shiro
```

### 3. Instalar las dependencias

```bash
npm ci
```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:5173/
```

No es necesario instalar ni ejecutar un servidor backend, configurar una base
de datos o proporcionar credenciales externas.

---

## 📜 Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la compilación de producción. |
| `npm run preview` | Permite visualizar la compilación de producción. |
| `npm run lint` | Ejecuta el análisis estático mediante ESLint. |
| `npm test` | Ejecuta las pruebas Jest. |
| `npm run test:watch` | Ejecuta Jest en modo observación. |
| `npm run test:coverage` | Genera el informe de cobertura. |
| `npm run test:e2e` | Ejecuta las pruebas Cypress. |
| `npm run test:e2e:open` | Abre la interfaz interactiva de Cypress. |

---

## 🧪 Estrategia de aseguramiento de calidad

El proyecto incorpora tres niveles de pruebas automatizadas:

| Nivel | Herramientas | Alcance |
|---|---|---|
| Unitario | Jest y React Testing Library | Funciones, utilidades, hooks y componentes aislados. |
| Integración | Jest, React Testing Library y MSW | Servicios, estado global, páginas y comunicación entre módulos. |
| End-to-End | Cypress y MSW | Flujos completos en un entorno de navegador. |

La estrategia prioriza la verificación del comportamiento funcional,
incluyendo escenarios satisfactorios, condiciones de error y mecanismos de
recuperación.

---

## ✅ Pruebas unitarias y de integración

Para ejecutar las pruebas:

```bash
npm test
```

### Suites implementadas

| Suite | Tipo | Pruebas |
|---|---|---:|
| filtrarEntrenamientos.test.js | Unitaria | 6 |
| seguimiento.test.js | Unitaria | 9 |
| entrenamientosService.test.js | Integración | 8 |
| EntrenamientoTarjeta.test.jsx | Unitaria | 3 |
| EjercicioTarjeta.test.jsx | Unitaria | 3 |
| FiltrosEntrenamientos.test.jsx | Unitaria | 5 |
| RegistroTarjeta.test.jsx | Unitaria | 4 |
| SeguimientoProvider.test.jsx | Integración | 8 |
| useSeguimiento.test.jsx | Unitaria | 1 |
| Entrenamientos.test.jsx | Integración | 6 |
| DetalleEntrenamiento.test.jsx | Integración | 4 |
| MiProgreso.test.jsx | Integración | 3 |
| App.test.jsx | Integración | 5 |
| **Total** | **13 suites** | **65** |

### Distribución

| Tipo de prueba | Cantidad |
|---|---:|
| Unitarias | 31 |
| Integración | 34 |
| **Total** | **65** |

### Resultados

- 13 suites satisfactorias.
- 65 pruebas satisfactorias.
- 0 pruebas fallidas.
- 100 % de casos ejecutados satisfactoriamente.

![Resultados Jest](evidencias/09-pruebas-jest.png)

---

## 📊 Cobertura de código

Para generar el informe de cobertura:

```bash
npm run test:coverage
```

### Resultados obtenidos

| Métrica | Mínimo de la actividad | Resultado |
|---|---:|---:|
| Statements | 70 % | 97,24 % |
| Branches | No especificado | 96,74 % |
| Functions | 70 % | 94,59 % |
| Lines | 70 % | 97,24 % |

### Resultados cuantitativos

| Métrica | Elementos cubiertos | Total |
|---|---:|---:|
| Statements | 1590 | 1635 |
| Branches | 119 | 123 |
| Functions | 35 | 37 |
| Lines | 1590 | 1635 |

### Umbrales de calidad

Jest está configurado para exigir un mínimo del 90 % en las cuatro métricas
de cobertura.

```javascript
coverageThreshold: {
  global: {
    statements: 90,
    branches: 90,
    functions: 90,
    lines: 90
  }
}
```

La medición considera los archivos JavaScript y JSX del directorio src,
incluidos los archivos de inicialización de React y MSW.

### Cobertura por módulo

| Módulo | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|
| App.jsx | 100 % | 100 % | 100 % | 100 % |
| Components | 100 % | 100 % | 100 % | 100 % |
| Context | 100 % | 100 % | 100 % | 100 % |
| GraphQL | 100 % | 100 % | 100 % | 100 % |
| Hooks | 100 % | 100 % | 100 % | 100 % |
| Mocks | 97,97 % | 94,11 % | 50 % | 97,97 % |
| Pages | 100 % | 100 % | 100 % | 100 % |
| Services | 90,62 % | 93,33 % | 100 % | 90,62 % |
| Utils | 100 % | 96,66 % | 100 % | 100 % |
| **Cobertura global** | **97,24 %** | **96,74 %** | **94,59 %** | **97,24 %** |

Los archivos main.jsx y browser.js no se ejecutan directamente mediante Jest.
Su comportamiento se comprueba funcionalmente mediante Cypress en un entorno
de navegador.

Las pruebas Cypress no se contabilizan dentro de los porcentajes de cobertura
generados por Jest.

### Informe en terminal

![Cobertura Jest](evidencias/10-cobertura-terminal.png)

### Informe HTML

Después de ejecutar las pruebas con cobertura, el informe se encuentra en:

```text
coverage/index.html
```

![Informe HTML de cobertura](evidencias/11-cobertura-html.png)

---

## 🌐 Pruebas End-to-End con Cypress

Las pruebas End-to-End verifican los flujos principales de la aplicación
utilizando su infraestructura real de frontend y los servicios simulados
mediante MSW.

### Preparación

Instalar y verificar el ejecutable de Cypress:

```bash
npx cypress install
npx cypress verify
```

### Ejecución en Microsoft Edge

Terminal 1:

```bash
npm run dev
```

Terminal 2:

```bash
npm run test:e2e -- --browser edge
```

### Ejecución en Electron

Con el servidor Vite ejecutándose:

```bash
npm run test:e2e -- --browser electron
```

### Suites implementadas

| Suite | Pruebas | Responsabilidad |
|---|---:|---|
| catalogo.cy.js | 4 | Navegación, Service Worker, REST, filtros y GraphQL. |
| seguimiento.cy.js | 4 | Registro, estadísticas, persistencia y eliminación. |
| errores.cy.js | 6 | Gestión de errores y recuperación. |
| **Total** | **14** | |

### Casos de prueba

| ID | Escenario |
|---|---|
| E2E-01 | Navegación desde Inicio, Service Worker y catálogo REST. |
| E2E-02 | Búsqueda y filtrado combinado. |
| E2E-03 | Estado vacío y restablecimiento de filtros. |
| E2E-04 | Consulta GraphQL y regreso al catálogo. |
| E2E-05 | Historial vacío y estadísticas iniciales. |
| E2E-06 | Registro de entrenamientos y estadísticas acumuladas. |
| E2E-07 | Sesiones repetidas y persistencia después de recargar. |
| E2E-08 | Eliminación de registros y persistencia del estado vacío. |
| E2E-09 | Error HTTP 500 y recuperación del catálogo. |
| E2E-10 | Respuesta JSON inválida. |
| E2E-11 | Error de conexión REST. |
| E2E-12 | Error GraphQL y regreso al catálogo. |
| E2E-13 | Entrenamiento inexistente. |
| E2E-14 | Página 404 y recuperación mediante navegación. |

### Validación del Service Worker

La suite del catálogo verifica que la aplicación esté controlada por el
Service Worker de MSW.

Esto complementa las pruebas Jest, permitiendo verificar la inicialización
de la infraestructura de simulación dentro de un navegador.

### Resultados

| Navegador | Suites | Pruebas satisfactorias | Pruebas fallidas |
|---|---:|---:|---:|
| Microsoft Edge | 3 | 14 | 0 |
| Electron | 3 | 14 | 0 |

Ambos entornos están basados en Chromium. Esta validación no representa una
comprobación completa de compatibilidad entre motores de navegador diferentes.

### Evidencia Microsoft Edge

![Cypress Edge](evidencias/12-cypress-edge.png)

### Evidencia Electron

![Cypress Electron](evidencias/13-cypress-electron.png)

---

## 🛡️ Calidad y mantenibilidad del código

Durante el desarrollo se aplicaron las siguientes prácticas:

- Separación de responsabilidades.
- Componentes reutilizables.
- Funciones auxiliares independientes.
- Principio DRY.
- Gestión explícita de errores.
- Validación de estructuras de datos.
- Cancelación de solicitudes HTTP.
- Hooks personalizados.
- Uso de useMemo y useCallback.
- Gestión explícita de valores retornados por operaciones de navegación.
- Navegación semántica y accesible.
- Pruebas independientes y reproducibles.
- Corrección de advertencias identificadas por SonarQube.

### Análisis estático

```bash
npm run lint
```

Validación estricta sin advertencias:

```bash
npm run lint -- --max-warnings=0
```

![Validación ESLint](evidencias/14-eslint.png)

---

## 📦 Compilación de producción

Para generar la compilación:

```bash
npm run build
```

Los archivos generados se almacenan en:

```text
dist/
```

Para visualizar la compilación:

```bash
npm run preview
```

Dirección de vista previa predeterminada:

```text
http://localhost:4173/fitness-shiro/
```

La configuración de Vite adapta la ruta base según el entorno de ejecución.

| Entorno | Ruta base |
|---|---|
| Desarrollo | `/` |
| Cypress | `/` |
| Producción | `/fitness-shiro/` |
| Vista previa | `/fitness-shiro/` |
| GitHub Pages | `/fitness-shiro/` |

![Compilación de producción](evidencias/15-build-produccion.png)

---

## ⚙️ Integración continua y despliegue continuo

El proyecto utiliza GitHub Actions para automatizar la validación de calidad
y la publicación en GitHub Pages.

### Workflow

```text
.github/workflows/ci-cd.yml
```

### Flujo de ejecución

```mermaid
flowchart TD
    A[Push o Pull Request] --> B[Instalar dependencias]
    B --> C[Validar ESLint]
    C --> D[Ejecutar Jest]
    D --> E[Validar cobertura]
    E --> F[Instalar Cypress]
    F --> G[Ejecutar pruebas E2E en Edge]
    G --> H[Compilar aplicación]
    H --> I{Validaciones satisfactorias y rama main sin PR}
    I -->|Sí| J[Publicar artefacto]
    J --> K[Desplegar en GitHub Pages]
    I -->|No| L[No desplegar]
```

### Quality Gate

| Validación | Condición |
|---|---|
| Dependencias | Instalación satisfactoria mediante npm ci. |
| ESLint | Cero errores y advertencias. |
| Jest | Todas las pruebas satisfactorias. |
| Statements | Cobertura mínima del 90 %. |
| Branches | Cobertura mínima del 90 %. |
| Functions | Cobertura mínima del 90 %. |
| Lines | Cobertura mínima del 90 %. |
| Cypress | Todas las pruebas satisfactorias. |
| Vite | Compilación satisfactoria. |

El trabajo de despliegue depende del trabajo de aseguramiento de calidad.
Si alguna validación obligatoria falla, la versión no se publica.

### Características adicionales

- Instalación reproducible mediante package-lock.json.
- Caché de dependencias npm.
- Ejecución automática ante push y pull request sobre main.
- Ejecución manual mediante workflow_dispatch.
- Control de concurrencia.
- Permisos restringidos por trabajo.
- Generación de artefactos de cobertura.
- Conservación de capturas ante fallos de Cypress.
- Despliegue condicionado al resultado de las pruebas.

### Evidencia del workflow

![GitHub Actions CI/CD](evidencias/16-github-actions.png)

### Evidencia del trabajo de calidad

![Quality assurance](evidencias/17-github-actions-calidad.png)

---

## 🚢 Despliegue en GitHub Pages

La aplicación utiliza HashRouter para permitir la navegación y recarga de
rutas internas sin depender de reglas de redirección en un servidor backend.

**Aplicación publicada:**

https://panshoow.github.io/fitness-shiro/

![Aplicación desplegada](evidencias/18-github-pages.png)

---

## 📋 Cumplimiento de la actividad

| Criterio | Implementación | Estado |
|---|---|:---:|
| Construcción funcional del frontend | React, HTML, CSS, JavaScript, REST y GraphQL. | ✅ |
| Pruebas Jest | Pruebas unitarias y de integración. | ✅ |
| React Testing Library | Componentes, hooks, interacciones y páginas completas. | ✅ |
| Cobertura de código | Más del 90 % en las cuatro métricas. | ✅ |
| Configuración de Cypress | Entorno E2E configurado y ejecutado. | ✅ |
| Pruebas End-to-End | 14 casos de prueba funcionales. | ✅ |
| Simulación backend | REST y GraphQL mediante MSW. | ✅ |
| Documentación | README y evidencias. | ✅ |

### Implementaciones complementarias

| Característica | Estado |
|---|:---:|
| Context API | ✅ |
| Persistencia mediante localStorage | ✅ |
| Gestión de errores | ✅ |
| Validación del Service Worker | ✅ |
| Análisis estático ESLint | ✅ |
| Revisión de código mediante SonarQube | ✅ |
| Integración continua | ✅ |
| Despliegue continuo | ✅ |
| GitHub Pages | ✅ |

---

## 📈 Resultados generales

| Indicador | Resultado |
|---|---:|
| Planes de entrenamiento | 8 |
| Categorías deportivas | 7 |
| Niveles de dificultad | 3 |
| Suites Jest | 13 |
| Pruebas unitarias | 31 |
| Pruebas de integración | 34 |
| Total de pruebas Jest | 65 |
| Suites Cypress | 3 |
| Pruebas End-to-End | 14 |
| Total de casos de prueba diferentes | 79 |
| Cobertura de sentencias | 97,24 % |
| Cobertura de ramas | 96,74 % |
| Cobertura de funciones | 94,59 % |
| Cobertura de líneas | 97,24 % |
| Evidencias documentadas | 18 |

Las ejecuciones de Cypress en Microsoft Edge y Electron corresponden a los
mismos 14 casos de prueba, por lo que no se contabilizan como casos diferentes.

---

## 📸 Índice de evidencias

| N.º | Evidencia | Archivo |
|---:|---|---|
| 01 | Página de inicio | [Ver](evidencias/01-pagina-inicio.png) |
| 02 | Catálogo REST | [Ver](evidencias/02-catalogo-rest.png) |
| 03 | Filtrado de entrenamientos | [Ver](evidencias/03-filtro-entrenamientos.png) |
| 04 | Detalle GraphQL | [Ver](evidencias/04-detalle-graphql.png) |
| 05 | Registro de entrenamiento | [Ver](evidencias/05-registro-entrenamiento.png) |
| 06 | Historial y estadísticas | [Ver](evidencias/06-mi-progreso.png) |
| 07 | Persistencia local | [Ver](evidencias/07-persistencia-local.png) |
| 08 | Historial vacío | [Ver](evidencias/08-progreso-vacio.png) |
| 09 | Pruebas Jest | [Ver](evidencias/09-pruebas-jest.png) |
| 10 | Cobertura en terminal | [Ver](evidencias/10-cobertura-terminal.png) |
| 11 | Informe HTML de cobertura | [Ver](evidencias/11-cobertura-html.png) |
| 12 | Cypress en Edge | [Ver](evidencias/12-cypress-edge.png) |
| 13 | Cypress en Electron | [Ver](evidencias/13-cypress-electron.png) |
| 14 | ESLint | [Ver](evidencias/14-eslint.png) |
| 15 | Compilación de producción | [Ver](evidencias/15-build-produccion.png) |
| 16 | GitHub Actions | [Ver](evidencias/16-github-actions.png) |
| 17 | Quality assurance | [Ver](evidencias/17-github-actions-calidad.png) |
| 18 | GitHub Pages | [Ver](evidencias/18-github-pages.png) |

---

## ⚠️ Alcance y consideraciones

Fitness Shiro es un proyecto académico frontend.

- Los servicios REST y GraphQL son simulados mediante MSW.
- No existe un servidor backend independiente.
- No se utiliza una base de datos remota.
- No se implementa autenticación de usuarios.
- Los registros se almacenan en el navegador utilizado.
- La información no se sincroniza entre dispositivos.
- La eliminación de los datos del navegador puede borrar el historial.
- Las duraciones y calorías corresponden a estimaciones referenciales.
- La aplicación no sustituye una planificación deportiva individualizada.

---

## 👨‍💻 Autor

**PanshoOw**

Estudiante de Analista Programador — Duoc UC.

- GitHub: https://github.com/PanshoOw

Proyecto desarrollado con fines académicos para la asignatura Desarrollo
Frontend II (PFY2202).

---

<p align="center">
  <strong>FITNESS SHIRO</strong><br>
  Entrena con propósito.<br><br>
  React · REST · GraphQL · Testing · CI/CD
</p>