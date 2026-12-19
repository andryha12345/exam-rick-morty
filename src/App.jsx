import { useState, useEffect } from 'react'
import { fetchCharacters } from './api/characters.js'
import SearchBar from './components/SearchBar.jsx'
import CharacterList from './components/CharacterList.jsx'
import Pagination from './components/Pagination.jsx'

function App() {
  const [characters, setCharacters] = useState([])
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let ignore = false

    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchCharacters({ name, status, page })
        if (!ignore) {
          setCharacters(data.results)
          setTotalPages(data.info.pages)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Помилка мережі')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [name, status, page, reloadKey])

  function handleSearch(newName) {
    setName(newName)
    setPage(1)
  }

  function handleStatusChange(newStatus) {
    setStatus(newStatus)
    setPage(1)
  }

  return (
    <main>
      <h1>Енциклопедія персонажів</h1>

      <SearchBar
        initialName={name}
        status={status}
        onSearch={handleSearch}
        onStatusChange={handleStatusChange}
      />

      {loading && <p role="status">Завантаження...</p>}

      {error && (
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setReloadKey((k) => k + 1)}>
            Повторити
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <CharacterList characters={characters} />
          {characters.length > 0 && (
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          )}
        </>
      )}
    </main>
  )
}

export default App
