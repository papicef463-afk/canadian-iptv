export interface Channel {
  id: string
  name: string
  url: string
  logo?: string
  country: string
  language: string
  category?: string
  tags?: string[]
  tvg_id?: string
  tvg_name?: string
  tvg_logo?: string
  epg_url?: string
  provider?: string
  quality?: StreamQuality
  isFavorite?: boolean
  lastWatched?: number
  rating?: number
}

export interface ChannelMetadata {
  id: string
  name: string
  logo: string
  description?: string
  website?: string
  social?: {
    facebook?: string
    twitter?: string
    instagram?: string
  }
}

export interface ChannelCategory {
  id: string
  name: string
  icon?: string
}

export type StreamQuality = 'auto' | 'hd' | 'fullhd' | 'sd' | 'mobile'

export interface QualityOption {
  label: string
  value: StreamQuality
  bitrate?: number
  resolution?: string
}
