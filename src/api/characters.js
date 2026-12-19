import { buildQuery } from '../utils/buildQuery.js'

const API_URL = 'https://rickandmortyapi.com/api/character'

export async function fetchCharacters({ name = '', status = '', page = 1 } = {}) {
  const query = buildQuery({ name, status, page })
  const response = await fetch(`${API_URL}${query}`)

  if (response.status === 404) {
    return {
      results: [],
      info: { count: 0, pages: 1, next: null, prev: null },
    }
  }

  if (!response.ok) {
    throw new Error('Помилка завантаження даних')
  }

  return response.json()
}
