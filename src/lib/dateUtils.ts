export const toDateStr = (date: Date): string => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export const fromDateStr = (str: string): Date => {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const formatKorean = (dateStr: string): string => {
  const d = fromDateStr(dateStr)
  const days = ['일', '월', '화', '수', '목', '금', '토']
  return `${d.getMonth() + 1}월 ${d.getDate()}일 (${days[d.getDay()]})`
}

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate()
}

export const getFirstDayOfMonth = (year: number, month: number): number => {
  return new Date(year, month, 1).getDay()
}

export const isSameDay = (a: string, b: string): boolean => a === b

export const isToday = (dateStr: string): boolean => {
  return dateStr === toDateStr(new Date())
}

export const isFuture = (dateStr: string): boolean => {
  return dateStr > toDateStr(new Date())
}
