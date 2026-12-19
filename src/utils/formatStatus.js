const statuses = {
  Alive: 'Живий',
  Dead: 'Мертвий',
  unknown: 'Невідомо',
}

export function formatStatus(status) {
  return statuses[status] || 'Невідомо'
}
