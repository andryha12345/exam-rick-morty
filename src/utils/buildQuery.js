export function buildQuery({ name = '', status = '', page = 1 } = {}) {
  const params = new URLSearchParams()

  if (page && Number(page) > 1) {
    params.set('page', String(page))
  }
  if (name && name.trim() !== '') {
    params.set('name', name.trim())
  }
  if (status && status.trim() !== '') {
    params.set('status', status.trim())
  }

  const query = params.toString()
  return query ? `?${query}` : ''
}
