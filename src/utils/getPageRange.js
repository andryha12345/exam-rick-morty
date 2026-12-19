export function getPageRange(current, total) {
  const safeTotal = total > 0 ? total : 1
  const safeCurrent = Math.min(Math.max(1, current), safeTotal)

  return {
    current: safeCurrent,
    total: safeTotal,
    isFirst: safeCurrent === 1,
    isLast: safeCurrent === safeTotal,
  }
}
