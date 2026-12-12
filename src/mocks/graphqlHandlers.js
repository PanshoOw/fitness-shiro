import { graphql } from 'msw/graphql'
import { HttpResponse } from 'msw/http'
import { delay } from 'msw/utils/delay'
import { obtenerDetalleSimulado } from './datosEntrenamientos.js'

const apiGraphQL = graphql.link('*/graphql')

export const graphqlHandlers = [
  apiGraphQL.query(
    'ObtenerDetalleEntrenamiento',
    async ({ variables }) => {
      const { entrenamientoId } = variables

      await delay(600)

      if (entrenamientoId === 'error-graphql') {
        return HttpResponse.json({
          errors: [
            {
              message: 'Error simulado al consultar el entrenamiento.'
            }
          ]
        })
      }

      const entrenamiento = obtenerDetalleSimulado(entrenamientoId)

      return HttpResponse.json({
        data: {
          entrenamiento
        }
      })
    }
  )
]