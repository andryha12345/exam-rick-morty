import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const BASE_API = 'https://rickandmortyapi.com' + '/api/character'

const sampleCharacters = [
  { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.jpg' },
  { id: 2, name: 'Morty Smith', status: 'Alive', species: 'Human', image: 'morty.jpg' },
]

function mockFetchOk(results = sampleCharacters, pages = 1) {
  return vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({
      results,
      info: { count: results.length, pages, next: null, prev: null },
    }),
  })
}

describe('<App />', () => {
  it('показує індикатор завантаження, а потім картки персонажів', async () => {
    mockFetchOk()
    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent('Завантаження...')

    const headings = await screen.findAllByRole('heading', { level: 2 })
    expect(headings).toHaveLength(2)
    expect(headings[0]).toHaveTextContent('Rick Sanchez')
  })

  it('виконує пошук за ім’ям після введення тексту і кліку «Знайти»', async () => {
    const user = userEvent.setup()
    const fetchSpy = mockFetchOk()

    render(<App />)
    await screen.findAllByRole('heading', { level: 2 })

    await user.type(screen.getByRole('textbox'), 'Rick')
    await user.click(screen.getByRole('button', { name: 'Знайти' }))

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(`${BASE_API}?name=Rick`)
    })
  })

  it('оновлює список при зміні фільтра статусу', async () => {
    const user = userEvent.setup()
    const fetchSpy = mockFetchOk()

    render(<App />)
    await screen.findAllByRole('heading', { level: 2 })

    await user.selectOptions(screen.getByLabelText('Статус'), 'dead')

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(`${BASE_API}?status=dead`)
    })
  })

  it('блокує кнопку «Назад» на першій сторінці та перемикає сторінку по кліку «Вперед»', async () => {
    const user = userEvent.setup()
    const fetchSpy = mockFetchOk(sampleCharacters, 2)

    render(<App />)
    await screen.findAllByRole('heading', { level: 2 })

    const prevButton = screen.getByRole('button', { name: 'Назад' })
    const nextButton = screen.getByRole('button', { name: 'Вперед' })

    expect(prevButton).toBeDisabled()
    expect(nextButton).toBeEnabled()

    await user.click(nextButton)

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(`${BASE_API}?page=2`)
    })
  })

  it('показує повідомлення «Нічого не знайдено» при порожньому результаті', async () => {
    mockFetchOk([])
    render(<App />)

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument()
  })

  it('показує помилку мережі та повторює запит після натискання «Повторити»', async () => {
    const user = userEvent.setup()
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValueOnce(new Error('Помилка мережі'))
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          results: sampleCharacters,
          info: { count: 2, pages: 1, next: null, prev: null },
        }),
      })

    render(<App />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Помилка мережі')

    await user.click(screen.getByRole('button', { name: 'Повторити' }))

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument()
    expect(fetchSpy).toHaveBeenCalledTimes(2)
  })
})
