import { describe, it, expect } from 'vitest'
import { buildQuery } from './buildQuery.js'

describe('buildQuery', () => {
  it('повертає порожній рядок без параметрів або на першій сторінці', () => {
    expect(buildQuery()).toBe('')
    expect(buildQuery({ name: '', status: '', page: 1 })).toBe('')
  })

  it('додає page, якщо сторінка більша за 1', () => {
    expect(buildQuery({ page: 2 })).toBe('?page=2')
  })

  it('формує рядок з ім’ям та статусом, пропускаючи порожні значення', () => {
    expect(buildQuery({ name: 'rick', status: 'alive', page: 1 })).toBe('?name=rick&status=alive')
  })

  it('кодує пробіли та спецсимволи в імені', () => {
    expect(buildQuery({ name: 'Rick & Morty' })).toBe('?name=Rick+%26+Morty')
  })
})
