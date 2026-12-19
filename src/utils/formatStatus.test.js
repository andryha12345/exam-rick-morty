import { describe, it, expect } from 'vitest'
import { formatStatus } from './formatStatus.js'

describe('formatStatus', () => {
  it('перекладає відомі статуси українською', () => {
    expect(formatStatus('Alive')).toBe('Живий')
    expect(formatStatus('Dead')).toBe('Мертвий')
    expect(formatStatus('unknown')).toBe('Невідомо')
  })

  it('повертає запасний варіант для невідомого або порожнього значення', () => {
    expect(formatStatus('SomethingElse')).toBe('Невідомо')
    expect(formatStatus('')).toBe('Невідомо')
  })
})
