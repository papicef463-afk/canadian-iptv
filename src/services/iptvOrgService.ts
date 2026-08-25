import axios, { AxiosInstance } from 'axios'
import type { Channel } from '@/types/channel'

const IPTV_ORG_API = 'https://iptv-org.github.io/api'
const CHANNELS_DB_URL = `${IPTV_ORG_API}/channels.json`
const COUNTRIES_DB_URL = `${IPTV_ORG_API}/countries.json`
const CATEGORIES_DB_URL = `${IPTV_ORG_API}/categories.json`
const GUIDES_DB_URL = `${IPTV_ORG_API}/guides.json`

interface IPTVChannel {
  id: string
  name: string
  logo?: string
  country: string
  tvg?: {
    id?: string
    name?: string
    logo?: string
  }
  group?: {
    title?: string
  }
  url: string
  raw: string
}

interface IPTVCountry {
  code: string
  name: string
}

interface IPTVCategory {
  id: string
  name: string
}

class IPTVOrgService {
  private client: AxiosInstance
  private channelsCache: Channel[] | null = null
  private channelsCacheTime: number = 0
  private cacheExpiry: number = 3600000 // 1 hour

  constructor() {
    this.client = axios.create({
      baseURL: IPTV_ORG_API,
      timeout: 10000,
      headers: {
        'User-Agent': 'Canadian-IPTV-Player/1.0',
      },
    })
  }

  /**
   * Fetch all Canadian channels
   */
  async getCanadianChannels(): Promise<Channel[]> {
    const now = Date.now()
    if (this.channelsCache && now - this.channelsCacheTime < this.cacheExpiry) {
      return this.channelsCache
    }

    try {
      const response = await this.client.get<IPTVChannel[]>('/channels.json')
      const allChannels = response.data

      // Filter for Canadian channels
      const canadianChannels: Channel[] = allChannels
        .filter((ch) => ch.country === 'CA')
        .map((ch) => ({
          id: ch.id,
          name: ch.name || ch.tvg?.name || 'Unknown',
          url: ch.url,
          logo: ch.logo || ch.tvg?.logo,
          country: 'CA',
          language: 'en',
          category: ch.group?.title,
          tvg_id: ch.tvg?.id,
          tvg_name: ch.tvg?.name,
          tvg_logo: ch.tvg?.logo,
          isFavorite: false,
        }))
        .filter((ch) => ch.url && ch.url.trim() !== '')

      this.channelsCache = canadianChannels
      this.channelsCacheTime = now

      return canadianChannels
    } catch (error) {
      console.error('Error fetching Canadian channels:', error)
      throw new Error('Failed to fetch channels from iptv-org')
    }
  }

  /**
   * Search channels by name or category
   */
  async searchChannels(query: string): Promise<Channel[]> {
    try {
      const channels = await this.getCanadianChannels()
      const lowerQuery = query.toLowerCase()

      return channels.filter(
        (ch) =>
          ch.name.toLowerCase().includes(lowerQuery) ||
          ch.category?.toLowerCase().includes(lowerQuery) ||
          ch.tvg_name?.toLowerCase().includes(lowerQuery)
      )
    } catch (error) {
      console.error('Error searching channels:', error)
      return []
    }
  }

  /**
   * Get channels by category
   */
  async getChannelsByCategory(category: string): Promise<Channel[]> {
    try {
      const channels = await this.getCanadianChannels()
      return channels.filter((ch) => ch.category === category)
    } catch (error) {
      console.error('Error fetching channels by category:', error)
      return []
    }
  }

  /**
   * Get a specific channel by ID
   */
  async getChannelById(id: string): Promise<Channel | null> {
    try {
      const channels = await this.getCanadianChannels()
      return channels.find((ch) => ch.id === id) || null
    } catch (error) {
      console.error('Error fetching channel:', error)
      return null
    }
  }

  /**
   * Get available categories for Canadian channels
   */
  async getCategories(): Promise<string[]> {
    try {
      const channels = await this.getCanadianChannels()
      const categories = new Set<string>()

      channels.forEach((ch) => {
        if (ch.category) {
          categories.add(ch.category)
        }
      })

      return Array.from(categories).sort()
    } catch (error) {
      console.error('Error fetching categories:', error)
      return []
    }
  }

  /**
   * Verify if a stream URL is accessible
   */
  async verifyStreamUrl(url: string, timeout: number = 5000): Promise<boolean> {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)

      const response = await this.client.head(url, {
        signal: controller.signal,
      })

      clearTimeout(timeoutId)
      return response.status < 400
    } catch (error) {
      console.warn(`Stream URL verification failed for ${url}:`, error)
      return false
    }
  }

  /**
   * Get M3U playlist for Canadian channels
   */
  async getM3UPlaylist(): Promise<string> {
    try {
      const channels = await this.getCanadianChannels()

      let m3u = '#EXTM3U x-tvg-url=""\n'

      channels.forEach((ch) => {
        const extinf = `#EXTINF:-1 tvg-id="${ch.tvg_id || ch.id}" tvg-name="${ch.name}" tvg-logo="${ch.logo || ''}" group-title="${ch.category || 'Uncategorized'}",${ch.name}\n`
        m3u += extinf + ch.url + '\n'
      })

      return m3u
    } catch (error) {
      console.error('Error generating M3U playlist:', error)
      throw new Error('Failed to generate M3U playlist')
    }
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.channelsCache = null
    this.channelsCacheTime = 0
  }
}

export const iptvOrgService = new IPTVOrgService()
export default iptvOrgService
