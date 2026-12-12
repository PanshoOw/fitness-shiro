export function construirUrlApi(ruta) {
  const base = import.meta.env?.BASE_URL ?? '/'

  return new URL(
    `${base}${ruta}`,
    globalThis.location.origin
  ).href
}