/**
 * Format time in seconds to HH:MM:SS format
 */
export function formatTime(seconds: number): string {
  if (!isFinite(seconds)) return '00:00:00'

  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)

  const pad = (n: number) => String(n).padStart(2, '0')

  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(secs)}`
  }
  return `${pad(minutes)}:${pad(secs)}`
}

/**
 * Format date for display
 */
export function formatDate(date: Date, format: string = 'YYYY-MM-DD'): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  const replacements: Record<string, string> = {
    YYYY: String(year),
    MM: month,
    DD: day,
    HH: hours,
    mm: minutes,
  }

  let result = format
  Object.entries(replacements).forEach(([key, value]) => {
    result = result.replace(key, value)
  })

  return result
}

/**
 * Get day name
 */
export function getDayName(date: Date, locale: string = 'en-CA'): string {
  return date.toLocaleDateString(locale, { weekday: 'long' })
}

/**
 * Get short day name
 */
export function getShortDayName(date: Date, locale: string = 'en-CA'): string {
  return date.toLocaleDateString(locale, { weekday: 'short' })
}

/**
 * Get month name
 */
export function getMonthName(date: Date, locale: string = 'en-CA'): string {
  return date.toLocaleDateString(locale, { month: 'long' })
}

/**
 * Check if date is today
 */
export function isToday(date: Date): boolean {
  const today = new Date()
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

/**
 * Check if date is in the past
 */
export function isPast(date: Date): boolean {
  return date.getTime() < Date.now()
}

/**
 * Check if date is in the future
 */
export function isFuture(date: Date): boolean {
  return date.getTime() > Date.now()
}

/**
 * Get days between two dates
 */
export function daysBetween(start: Date, end: Date): number {
  const msPerDay = 24 * 60 * 60 * 1000
  return Math.floor((end.getTime() - start.getTime()) / msPerDay)
}
