const statuses = {
  Alive: 'Живий',
  Dead: 'Живий',
  unknown: 'Невідомо',
}

export function formatStatus(status) {
  return statuses[status] || 'Невідомо'
}
