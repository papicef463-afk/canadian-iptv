import type { EPGProgram, EPGFilter } from '@/types/epg'
import type { Channel } from '@/types/channel'

/**
 * Filter programs by various criteria
 */
export function filterPrograms(
  programs: EPGProgram[],
  filters: {
    channels?: string[]
    years?: number[]
    categories?: string[]
    searchQuery?: string
    dateRange?: { start: Date; end: Date }
  }
): EPGProgram[] {
  return programs.filter((prog) => {
    // Filter by channels
    if (filters.channels && filters.channels.length > 0) {
      if (!filters.channels.includes(prog.channelId)) {
        return false
      }
    }

    // Filter by years
    if (filters.years && filters.years.length > 0) {
      const progYear = new Date(prog.startTime).getFullYear()
      if (!filters.years.includes(progYear)) {
        return false
      }
    }

    // Filter by categories
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(prog.category || '')) {
        return false
      }
    }

    // Search by title/description
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      const titleMatch = prog.title.toLowerCase().includes(query)
      const descMatch = prog.description?.toLowerCase().includes(query) || false
      if (!titleMatch && !descMatch) {
        return false
      }
    }

    // Filter by date range
    if (filters.dateRange) {
      const startTime = filters.dateRange.start.getTime()
      const endTime = filters.dateRange.end.getTime()
      if (prog.endTime <= startTime || prog.startTime >= endTime) {
        return false
      }
    }

    return true
  })
}

/**
 * Filter channels by various criteria
 */
export function filterChannels(
  channels: Channel[],
  filters: {
    categories?: string[]
    searchQuery?: string
    languages?: string[]
    favorites?: boolean
  }
): Channel[] {
  return channels.filter((ch) => {
    // Filter by categories
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(ch.category || '')) {
        return false
      }
    }

    // Search by name/category
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      const nameMatch = ch.name.toLowerCase().includes(query)
      const categoryMatch = ch.category?.toLowerCase().includes(query) || false
      if (!nameMatch && !categoryMatch) {
        return false
      }
    }

    // Filter by languages
    if (filters.languages && filters.languages.length > 0) {
      if (!filters.languages.includes(ch.language)) {
        return false
      }
    }

    // Filter by favorites
    if (filters.favorites) {
      if (!ch.isFavorite) {
        return false
      }
    }

    return true
  })
}

/**
 * Sort channels
 */
export function sortChannels(
  channels: Channel[],
  sortBy: 'name' | 'category' | 'recent' = 'name'
): Channel[] {
  const sorted = [...channels]

  switch (sortBy) {
    case 'name':
      sorted.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'category':
      sorted.sort((a, b) => {
        const catA = a.category || 'Z'
        const catB = b.category || 'Z'
        return catA.localeCompare(catB)
      })
      break
    case 'recent':
      sorted.sort((a, b) => (b.lastWatched || 0) - (a.lastWatched || 0))
      break
  }

  return sorted
}

/**
 * Sort programs
 */
export function sortPrograms(
  programs: EPGProgram[],
  sortBy: 'time' | 'title' | 'duration' = 'time'
): EPGProgram[] {
  const sorted = [...programs]

  switch (sortBy) {
    case 'time':
      sorted.sort((a, b) => a.startTime - b.startTime)
      break
    case 'title':
      sorted.sort((a, b) => a.title.localeCompare(b.title))
      break
    case 'duration':
      sorted.sort((a, b) => b.duration - a.duration)
      break
  }

  return sorted
}
