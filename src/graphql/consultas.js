import { gql } from '@apollo/client'

export const OBTENER_DETALLE_ENTRENAMIENTO = gql`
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
`