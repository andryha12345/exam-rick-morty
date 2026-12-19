import { describe, it, expect } from 'vitest'
import { getPageRange } from './getPageRange.js'

describe('getPageRange', () => {
  it('блокує «Назад» на першій сторінці', () => {
    expect(getPageRange(1, 5)).toEqual({
      current: 1,
      total: 5,
      isFirst: true,
      isLast: false,
    })
  })

  it('дозволяє обидві кнопки на середній сторінці', () => {
    expect(getPageRange(3, 5)).toEqual({
      current: 3,
      total: 5,
      isFirst: false,
      isLast: false,
    })
  })

  it('блокує «Вперед» на останній сторінці', () => {
    expect(getPageRange(5, 5)).toEqual({
      current: 5,
      total: 5,
      isFirst: false,
      isLast: true,
    })
  })

  it('коригує вихід сторінки за межі діапазону', () => {
    expect(getPageRange(10, 4).current).toBe(4)
    expect(getPageRange(0, 4).current).toBe(1)
  })
})
