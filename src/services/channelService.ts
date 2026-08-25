import type { Channel } from '@/types/channel'

interface LocalChannelData {
  channels: Channel[]
}

class ChannelService {
  private channels: Channel[] = []
  private localChannelsUrl = '/data/canadian_networks.json'

  /**
   * Load channels from local JSON or remote source
   */
  async loadChannels(): Promise<Channel[]> {
    try {
      const response = await fetch(this.localChannelsUrl)
      const data: LocalChannelData = await response.json()
      this.channels = data.channels
      return this.channels
    } catch (error) {
      console.error('Error loading channels:', error)
      return []
    }
  }

  /**
   * Get all channels
   */
  getChannels(): Channel[] {
    return this.channels
  }

  /**
   * Get channel by ID
   */
  getChannelById(id: string): Channel | undefined {
    return this.channels.find((ch) => ch.id === id)
  }

  /**
   * Search channels
   */
  searchChannels(query: string): Channel[] {
    const lowerQuery = query.toLowerCase()
    return this.channels.filter(
      (ch) =>
        ch.name.toLowerCase().includes(lowerQuery) ||
        ch.category?.toLowerCase().includes(lowerQuery)
    )
  }

  /**
   * Get channels by category
   */
  getChannelsByCategory(category: string): Channel[] {
    return this.channels.filter((ch) => ch.category === category)
  }

  /**
   * Get unique categories
   */
  getCategories(): string[] {
    const categories = new Set<string>()
    this.channels.forEach((ch) => {
      if (ch.category) {
        categories.add(ch.category)
      }
    })
    return Array.from(categories).sort()
  }

  /**
   * Add channel to favorites
   */
  addToFavorites(channelId: string): void {
    const channel = this.getChannelById(channelId)
    if (channel) {
      channel.isFavorite = true
      this.saveFavoritesToLocalStorage()
    }
  }

  /**
   * Remove channel from favorites
   */
  removeFromFavorites(channelId: string): void {
    const channel = this.getChannelById(channelId)
    if (channel) {
      channel.isFavorite = false
      this.saveFavoritesToLocalStorage()
    }
  }

  /**
   * Get favorite channels
   */
  getFavoriteChannels(): Channel[] {
    return this.channels.filter((ch) => ch.isFavorite)
  }

  /**
   * Save favorites to local storage
   */
  private saveFavoritesToLocalStorage(): void {
    const favorites = this.getFavoriteChannels().map((ch) => ch.id)
    localStorage.setItem('iptv-favorites', JSON.stringify(favorites))
  }

  /**
   * Load favorites from local storage
   */
  loadFavoritesFromLocalStorage(): void {
    try {
      const stored = localStorage.getItem('iptv-favorites')
      if (stored) {
        const favoriteIds: string[] = JSON.parse(stored)
        this.channels.forEach((ch) => {
          ch.isFavorite = favoriteIds.includes(ch.id)
        })
      }
    } catch (error) {
      console.error('Error loading favorites:', error)
    }
  }

  /**
   * Track channel watch history
   */
  updateLastWatched(channelId: string): void {
    const channel = this.getChannelById(channelId)
    if (channel) {
      channel.lastWatched = Date.now()
      localStorage.setItem(`last-watched-${channelId}`, Date.now().toString())
    }
  }

  /**
   * Get last watched channel
   */
  getLastWatchedChannel(): Channel | undefined {
    let lastWatched: Channel | undefined
    let lastTime = 0

    this.channels.forEach((ch) => {
      if (ch.lastWatched && ch.lastWatched > lastTime) {
        lastTime = ch.lastWatched
        lastWatched = ch
      }
    })

    return lastWatched
  }
}

export const channelService = new ChannelService()
export default channelService
