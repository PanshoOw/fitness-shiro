const planes = [
  {
    id: 'fuerza-inferior',
    titulo: 'Fuerza de tren inferior',
    categoria: 'Fuerza',
    duracionMin: 60,
    nivel: 'Intermedio',
    descripcion: 'Desarrolla la fuerza del tren inferior mediante ejercicios multiarticulares y complementarios.',
    caloriasQuemadas: 320,
    ejercicios: [
      {
        id: 'sentadilla',
        nombre: 'Sentadilla trasera',
        series: 4,
        repeticiones: '6',
        descansoSeg: 180
      },
      {
        id: 'bulgara',
        nombre: 'Sentadilla búlgara',
        series: 3,
        repeticiones: '8 por pierna',
        descansoSeg: 90
      },
      {
        id: 'hip-thrust',
        nombre: 'Hip thrust',
        series: 3,
        repeticiones: '10',
        descansoSeg: 90
      },
      {
        id: 'curl-femoral',
        nombre: 'Curl femoral',
        series: 3,
        repeticiones: '12',
        descansoSeg: 60
      }
    ]
  },
  {
    id: 'fuerza-superior',
    titulo: 'Fuerza de tren superior',
    categoria: 'Fuerza',
    duracionMin: 55,
    nivel: 'Intermedio',
    descripcion: 'Fortalece los principales grupos musculares del torso mediante patrones de empuje y tracción.',
    caloriasQuemadas: 280,
    ejercicios: [
      {
        id: 'press-banca',
        nombre: 'Press de banca',
        series: 4,
        repeticiones: '8',
        descansoSeg: 120
      },
      {
        id: 'dominadas',
        nombre: 'Dominadas',
        series: 3,
        repeticiones: '6',
        descansoSeg: 120
      },
      {
        id: 'remo-mancuerna',
        nombre: 'Remo unilateral con mancuerna',
        series: 3,
        repeticiones: '10 por lado',
        descansoSeg: 90
      },
      {
        id: 'elevaciones-laterales',
        nombre: 'Elevaciones laterales',
        series: 3,
        repeticiones: '12',
        descansoSeg: 60
      }
    ]
  },
  {
    id: 'potencia-explosiva',
    titulo: 'Potencia y explosividad',
    categoria: 'Potencia',
    duracionMin: 40,
    nivel: 'Avanzado',
    descripcion: 'Mejora la capacidad de producir fuerza rápidamente mediante ejercicios explosivos y pliométricos.',
    caloriasQuemadas: 240,
    ejercicios: [
      {
        id: 'saltos-cajon',
        nombre: 'Saltos al cajón',
        series: 4,
        repeticiones: '4',
        descansoSeg: 120
      },
      {
        id: 'sentadilla-explosiva',
        nombre: 'Sentadilla explosiva',
        series: 4,
        repeticiones: '4',
        descansoSeg: 120
      },
      {
        id: 'step-up-explosivo',
        nombre: 'Step-up explosivo',
        series: 3,
        repeticiones: '5 por pierna',
        descansoSeg: 90
      }
    ]
  },
  {
    id: 'resistencia-aerobica',
    titulo: 'Resistencia aeróbica',
    categoria: 'Cardio',
    duracionMin: 35,
    nivel: 'Principiante',
    descripcion: 'Desarrolla la capacidad aeróbica mediante actividades cardiovasculares de intensidad moderada.',
    caloriasQuemadas: 220,
    ejercicios: [
      {
        id: 'caminata-activa',
        nombre: 'Caminata activa',
        series: 1,
        repeticiones: '5 minutos',
        descansoSeg: 0
      },
      {
        id: 'carrera-continua',
        nombre: 'Carrera continua moderada',
        series: 1,
        repeticiones: '25 minutos',
        descansoSeg: 0
      },
      {
        id: 'vuelta-calma',
        nombre: 'Caminata de recuperación',
        series: 1,
        repeticiones: '5 minutos',
        descansoSeg: 0
      }
    ]
  },
  {
    id: 'resistencia-intermitente',
    titulo: 'Resistencia intermitente',
    categoria: 'HIIT',
    duracionMin: 30,
    nivel: 'Avanzado',
    descripcion: 'Alterna esfuerzos de alta intensidad con períodos de recuperación para desarrollar el acondicionamiento cardiovascular.',
    caloriasQuemadas: 300,
    ejercicios: [
      {
        id: 'bicicleta-calentamiento',
        nombre: 'Bicicleta de calentamiento',
        series: 1,
        repeticiones: '8 minutos',
        descansoSeg: 0
      },
      {
        id: 'intervalos-bicicleta',
        nombre: 'Intervalos en bicicleta',
        series: 8,
        repeticiones: '30 segundos',
        descansoSeg: 90
      },
      {
        id: 'bicicleta-recuperacion',
        nombre: 'Pedaleo de recuperación',
        series: 1,
        repeticiones: '6 minutos',
        descansoSeg: 0
      }
    ]
  },
  {
    id: 'agilidad-velocidad',
    titulo: 'Agilidad y velocidad',
    categoria: 'Agilidad',
    duracionMin: 40,
    nivel: 'Intermedio',
    descripcion: 'Desarrolla la aceleración, la coordinación y la capacidad de cambiar de dirección.',
    caloriasQuemadas: 260,
    ejercicios: [
      {
        id: 'aceleraciones',
        nombre: 'Aceleraciones lineales',
        series: 6,
        repeticiones: '20 metros',
        descansoSeg: 90
      },
      {
        id: 'cambios-direccion',
        nombre: 'Cambios de dirección a 90°',
        series: 4,
        repeticiones: '3 por lado',
        descansoSeg: 90
      },
      {
        id: 'agilidad-reactiva',
        nombre: 'Agilidad reactiva',
        series: 4,
        repeticiones: '15 segundos',
        descansoSeg: 60
      }
    ]
  },
  {
    id: 'estabilidad-core',
    titulo: 'Estabilidad y fortalecimiento del core',
    categoria: 'Core',
    duracionMin: 25,
    nivel: 'Principiante',
    descripcion: 'Fortalece la musculatura del tronco mediante ejercicios de estabilidad y control postural.',
    caloriasQuemadas: 120,
    ejercicios: [
      {
        id: 'plancha-frontal',
        nombre: 'Plancha frontal',
        series: 3,
        repeticiones: '30 segundos',
        descansoSeg: 45
      },
      {
        id: 'pallof-press',
        nombre: 'Pallof press',
        series: 3,
        repeticiones: '10 por lado',
        descansoSeg: 45
      },
      {
        id: 'dead-bug',
        nombre: 'Dead bug',
        series: 3,
        repeticiones: '10 por lado',
        descansoSeg: 45
      }
    ]
  },
  {
    id: 'movilidad-articular',
    titulo: 'Movilidad y control articular',
    categoria: 'Movilidad',
    duracionMin: 20,
    nivel: 'Principiante',
    descripcion: 'Trabaja la movilidad de tobillos, caderas, columna torácica y hombros mediante movimientos controlados.',
    caloriasQuemadas: 80,
    ejercicios: [
      {
        id: 'movilidad-tobillo',
        nombre: 'Movilidad de tobillo',
        series: 2,
        repeticiones: '12 por lado',
        descansoSeg: 30
      },
      {
        id: 'movilidad-cadera',
        nombre: 'Rotaciones de cadera 90/90',
        series: 2,
        repeticiones: '10 por lado',
        descansoSeg: 30
      },
      {
        id: 'rotacion-toracica',
        nombre: 'Rotaciones torácicas',
        series: 2,
        repeticiones: '10 por lado',
        descansoSeg: 30
      },
      {
        id: 'rotacion-hombro',
        nombre: 'Rotaciones externas de hombro',
        series: 2,
        repeticiones: '15 por lado',
        descansoSeg: 30
      }
    ]
  }
]

export const entrenamientos = planes.map(plan => ({
  id: plan.id,
  titulo: plan.titulo,
  categoria: plan.categoria,
  duracionMin: plan.duracionMin,
  nivel: plan.nivel,
  descripcion: plan.descripcion
}))

export function obtenerDetalleSimulado(id) {
  const plan = planes.find(entrenamiento => entrenamiento.id === id)

  if (!plan) {
    return null
  }

  return {
    ...plan,
    __typename: 'Entrenamiento',
    ejercicios: plan.ejercicios.map(ejercicio => ({
      ...ejercicio,
      __typename: 'Ejercicio'
    }))
  }
}