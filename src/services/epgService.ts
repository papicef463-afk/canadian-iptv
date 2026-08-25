import { parseStringPromise, Builder } from 'fast-xml-parser'
import type { EPGProgram, EPGData, EPGFilter } from '@/types/epg'

interface XMLTVChannel {
  '@_id': string
  'display-name': string | string[]
  icon?: { '@_src': string }
}

interface XMLTVProgramme {
  '@_start': string
  '@_stop': string
  '@_channel': string
  title: string | { '#text': string }
  desc?: string | { '#text': string }
  category?: string | string[]
  icon?: { '@_src': string }
  'episode-num'?: string
  year?: string
  'air-date'?: string
  credits?: {
    director?: string | string[]
    actor?: string | string[]
    writer?: string | string[]
  }
}

interface XMLTVData {
  tv: {
    channel: XMLTVChannel | XMLTVChannel[]
    programme: XMLTVProgramme | XMLTVProgramme[]
  }
}

class EPGService {
  /**
   * Parse XMLTV format EPG data
   */
  async parseXMLTV(xmlContent: string): Promise<EPGData[]> {
    try {
      const parsed = (await parseStringPromise(xmlContent)) as XMLTVData
      const data = parsed.tv

      const channels = Array.isArray(data.channel) ? data.channel : [data.channel]
      const programmes = Array.isArray(data.programme) ? data.programme : [data.programme]

      // Group programs by channel
      const epgByChannel: Record<string, EPGProgram[]> = {}

      programmes.forEach((prog) => {
        const channelId = prog['@_channel']
        if (!epgByChannel[channelId]) {
          epgByChannel[channelId] = []
        }

        const program: EPGProgram = {
          id: `${channelId}-${prog['@_start']}`,
          channelId,
          title: typeof prog.title === 'string' ? prog.title : prog.title?.['#text'] || 'Unknown',
          description: typeof prog.desc === 'string' ? prog.desc : prog.desc?.['#text'],
          startTime: this.parseXMLTVTime(prog['@_start']),
          endTime: this.parseXMLTVTime(prog['@_stop']),
          duration: 0, // Will be calculated
          category: Array.isArray(prog.category) ? prog.category[0] : prog.category,
          year: prog.year ? parseInt(prog.year) : undefined,
        }

        program.duration = Math.floor((program.endTime - program.startTime) / 1000)
        epgByChannel[channelId].push(program)
      })

      return Object.entries(epgByChannel).map(([channelId, programs]) => ({
        channelId,
        programs: programs.sort((a, b) => a.startTime - b.startTime),
      }))
    } catch (error) {
      console.error('Error parsing XMLTV:', error)
      throw new Error('Failed to parse XMLTV data')
    }
  }

  /**
   * Convert XMLTV time format to Unix timestamp
   * Format: YYYYMMDDHHmmss +TZTZ
   */
  private parseXMLTVTime(timeStr: string): number {
    // Remove timezone info and parse
    const cleaned = timeStr.split(' ')[0]
    const year = parseInt(cleaned.substring(0, 4))
    const month = parseInt(cleaned.substring(4, 6)) - 1 // JS months are 0-based
    const day = parseInt(cleaned.substring(6, 8))
    const hours = parseInt(cleaned.substring(8, 10))
    const minutes = parseInt(cleaned.substring(10, 12))
    const seconds = parseInt(cleaned.substring(12, 14)) || 0

    return new Date(year, month, day, hours, minutes, seconds).getTime()
  }

  /**
   * Filter EPG programs based on criteria
   */
  filterPrograms(programs: EPGProgram[], filter: EPGFilter): EPGProgram[] {
    return programs.filter((prog) => {
      // Filter by year
      if (filter.year && prog.year !== filter.year) {
        return false
      }

      // Filter by date range
      if (filter.startDate) {
        const startTime = filter.startDate.getTime()
        if (prog.endTime <= startTime) {
          return false
        }
      }

      if (filter.endDate) {
        const endTime = filter.endDate.getTime()
        if (prog.startTime >= endTime) {
          return false
        }
      }

      // Filter by channel
      if (filter.channelId && prog.channelId !== filter.channelId) {
        return false
      }

      // Filter by category
      if (filter.category && prog.category !== filter.category) {
        return false
      }

      // Search by title or description
      if (filter.searchQuery) {
        const query = filter.searchQuery.toLowerCase()
        const titleMatch = prog.title.toLowerCase().includes(query)
        const descMatch = prog.description?.toLowerCase().includes(query) || false

        if (!titleMatch && !descMatch) {
          return false
        }
      }

      return true
    })
  }

  /**
   * Get programs for a specific channel and date
   */
  getProgramsForChannelDate(
    programs: EPGProgram[],
    channelId: string,
    date: Date
  ): EPGProgram[] {
    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)

    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)

    return this.filterPrograms(programs, {
      channelId,
      startDate: startOfDay,
      endDate: endOfDay,
    })
  }

  /**
   * Get currently airing program
   */
  getCurrentProgram(programs: EPGProgram[], channelId: string): EPGProgram | null {
    const now = Date.now()

    return (
      programs.find(
        (prog) => prog.channelId === channelId && prog.startTime <= now && prog.endTime > now
      ) || null
    )
  }

  /**
   * Get next programs
   */
  getNextPrograms(
    programs: EPGProgram[],
    channelId: string,
    count: number = 5
  ): EPGProgram[] {
    const now = Date.now()

    return programs
      .filter((prog) => prog.channelId === channelId && prog.startTime >= now)
      .sort((a, b) => a.startTime - b.startTime)
      .slice(0, count)
  }

  /**
   * Extract unique years from programs
   */
  getAvailableYears(programs: EPGProgram[]): number[] {
    const years = new Set<number>()

    programs.forEach((prog) => {
      if (prog.year) {
        years.add(prog.year)
      } else {
        const date = new Date(prog.startTime)
        years.add(date.getFullYear())
      }
    })

    return Array.from(years).sort((a, b) => b - a)
  }

  /**
   * Get unique categories
   */
  getCategories(programs: EPGProgram[]): string[] {
    const categories = new Set<string>()

    programs.forEach((prog) => {
      if (prog.category) {
        categories.add(prog.category)
      }
    })

    return Array.from(categories).sort()
  }
}

export const epgService = new EPGService()
export default epgService
