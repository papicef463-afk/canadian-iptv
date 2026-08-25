export interface EPGProgram {
  id: string
  channelId: string
  title: string
  description?: string
  startTime: number // Unix timestamp
  endTime: number // Unix timestamp
  duration: number // In seconds
  category?: string
  rating?: number
  image?: string
  director?: string
  cast?: string[]
  country?: string
  year?: number
  episode?: {
    season: number
    number: number
    total?: number
  }
}

export interface EPGData {
  channelId: string
  programs: EPGProgram[]
}

export interface EPGFilter {
  year?: number
  startDate?: Date
  endDate?: Date
  channelId?: string
  category?: string
  searchQuery?: string
  isFavoriteOnly?: boolean
}

export interface EPGSource {
  id: string
  name: string
  url: string
  format: 'xmltv' | 'm3u'
  updateFrequency: number // In seconds
  lastUpdated?: number
  isActive: boolean
}

export interface EPGCache {
  channelId: string
  data: EPGProgram[]
  timestamp: number
  expiresAt: number
}
