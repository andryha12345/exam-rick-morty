import { getPageRange } from '../utils/getPageRange.js'

export default function Pagination({ page, totalPages, onPageChange }) {
  const { current, total, isFirst, isLast } = getPageRange(page, totalPages)

  return (
    <nav>
      <button type="button" disabled={isFirst} onClick={() => onPageChange(current - 1)}>Назад</button>
      <span>Сторінка {current} з {total}</span>
      <button type="button" disabled={isLast} onClick={() => onPageChange(current + 1)}>Вперед</button>
    </nav>
  )
}
