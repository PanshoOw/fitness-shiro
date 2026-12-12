function normalizarTexto(texto) {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
}

export function filtrarEntrenamientos(
  entrenamientos,
  busqueda,
  categoria
) {
  const termino = normalizarTexto(busqueda)

  return entrenamientos.filter(entrenamiento => {
    const coincideBusqueda = normalizarTexto(
      entrenamiento.titulo
    ).includes(termino)

    const coincideCategoria =
      categoria === 'Todas' ||
      entrenamiento.categoria === categoria

    return coincideBusqueda && coincideCategoria
  })
}