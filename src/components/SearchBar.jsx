import { useState } from 'react'

export default function SearchBar({ initialName = '', status = '', onSearch, onStatusChange }) {
  const [text, setText] = useState(initialName)

  function handleSubmit(event) {
    event.preventDefault()
    onSearch(text)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Пошук за ім"ям
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Наприклад, Rick"
        />
      </label>

      <button type="submit">Знайти</button>

      <label>
        Статус
        <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="">Усі</option>
          <option value="alive">Живі</option>
          <option value="dead">Мертві</option>
          <option value="unknown">Невідомо</option>
        </select>
      </label>
    </form>
  )
}
