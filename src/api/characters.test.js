import { describe, it, expect, vi, afterEach } from 'vitest'
import { fetchCharacters } from './characters.js'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('fetchCharacters', () => {
  it('повертає список персонажів при успішній відповіді та викликає fetch з очікуваним URL', async () => {
    const mockData = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.jpg' }],
    }

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => mockData,
    })

    const data = await fetchCharacters({ name: 'rick', status: 'alive', page: 2 })

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character' + '?page=2&name=rick&status=alive'
    )
    expect(data.results).toHaveLength(1)
    expect(data.results[0].name).toBe('Rick Sanchez')
  })

  it('повертає порожній список при відповіді 404, а не помилку', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
    })

    const data = await fetchCharacters({ name: 'unknown_character_xyz' })

    expect(data.results).toEqual([])
    expect(data.info.count).toBe(0)
  })

  it('кидає помилку при відповіді 500 або збої мережі', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    })

    await expect(fetchCharacters()).rejects.toThrow('Помилка завантаження даних')

    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'))
    await expect(fetchCharacters()).rejects.toThrow('Network error')
  })
})
