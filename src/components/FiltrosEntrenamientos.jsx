export default function FiltrosEntrenamientos({
  busqueda,
  categoria,
  categorias,
  onBusquedaChange,
  onCategoriaChange,
  onLimpiar
}) {
  return (
    <section
      className="filtros"
      aria-label="Filtros de entrenamientos"
    >
      <div className="campo-formulario">
        <label htmlFor="buscar-entrenamiento">
          Buscar entrenamiento
        </label>

        <input
          id="buscar-entrenamiento"
          type="search"
          placeholder="Ej. Fuerza, cardio..."
          value={busqueda}
          onChange={evento =>
            onBusquedaChange(evento.target.value)
          }
        />
      </div>

      <div className="campo-formulario">
        <label htmlFor="categoria-entrenamiento">
          Categoría
        </label>

        <select
          id="categoria-entrenamiento"
          value={categoria}
          onChange={evento =>
            onCategoriaChange(evento.target.value)
          }
        >
          <option value="Todas">
            Todas las categorías
          </option>

          {categorias.map(opcion => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>
      </div>

      <button
        className="boton boton-secundario"
        type="button"
        onClick={onLimpiar}
      >
        Limpiar filtros
      </button>
    </section>
  )
}