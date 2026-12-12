import {
  describe,
  expect,
  test
} from '@jest/globals'

import { renderHook } from '@testing-library/react'

import { useSeguimiento } from '../../src/hooks/useSeguimiento.js'

describe('useSeguimiento', () => {
  test('impide utilizar el hook fuera de SeguimientoProvider', () => {
    expect(() => {
      renderHook(() => useSeguimiento())
    }).toThrow(
      'useSeguimiento debe utilizarse dentro de SeguimientoProvider.'
    )
  })
})