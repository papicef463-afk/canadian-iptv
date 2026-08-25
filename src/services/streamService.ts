import type { Channel, StreamQuality } from '@/types'

class StreamService {
  private streamCache: Map<string, string> = new Map()
  private cacheExpiry: number = 300000 // 5 minutes
  private cacheTimes: Map<string, number> = new Map()

  /**
   * Get stream URL for a channel
   */
  async getStreamUrl(channel: Channel, quality: StreamQuality = 'auto'): Promise<string> {
    try {
      // Check cache first
      const cacheKey = `${channel.id}-${quality}`
      const cached = this.getFromCache(cacheKey)
      if (cached) {
        return cached
      }

      // Return the channel URL (with quality parameter if applicable)
      let url = channel.url

      if (quality !== 'auto' && url.includes('?')) {
        url += `&quality=${quality}`
      } else if (quality !== 'auto') {
        url += `?quality=${quality}`
      }

      // Cache the URL
      this.setCache(cacheKey, url)

      return url
    } catch (error) {
      console.error('Error getting stream URL:', error)
      throw new Error('Failed to get stream URL')
    }
  }

  /**
   * Verify stream accessibility
   */
  async verifyStream(url: string, timeout: number = 5000): Promise<boolean> {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)

      const response = await fetch(url, {
        method: 'HEAD',
        signal: controller.signal,
        headers: {
          'User-Agent': 'Canadian-IPTV-Player/1.0',
        },
      })

      clearTimeout(timeoutId)
      return response.status < 400
    } catch (error) {
      console.warn(`Stream verification failed for ${url}:`, error)
      return false
    }
  }

  /**
   * Get quality options for HLS streams
   */
  getQualityOptions(): Array<{ label: string; value: StreamQuality }> {
    return [
      { label: 'Auto (Adaptive)', value: 'auto' },
      { label: 'Full HD (1080p)', value: 'fullhd' },
      { label: 'HD (720p)', value: 'hd' },
      { label: 'SD (480p)', value: 'sd' },
      { label: 'Mobile (360p)', value: 'mobile' },
    ]
  }

  /**
   * Get quality settings
   */
  getQualitySettings() {
    return {
      auto: { bitrate: 'adaptive', resolution: 'adaptive' },
      fullhd: { bitrate: 8000, resolution: '1920x1080' },
      hd: { bitrate: 5000, resolution: '1280x720' },
      sd: { bitrate: 2500, resolution: '854x480' },
      mobile: { bitrate: 1500, resolution: '640x360' },
    }
  }

  /**
   * Cache management
   */
  private setCache(key: string, value: string): void {
    this.streamCache.set(key, value)
    this.cacheTimes.set(key, Date.now())
  }

  private getFromCache(key: string): string | null {
    const cached = this.streamCache.get(key)
    const cachedTime = this.cacheTimes.get(key)

    if (!cached || !cachedTime) {
      return null
    }

    if (Date.now() - cachedTime > this.cacheExpiry) {
      this.streamCache.delete(key)
      this.cacheTimes.delete(key)
      return null
    }

    return cached
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.streamCache.clear()
    this.cacheTimes.clear()
  }

  /**
   * Generate HLS manifest URL with quality param
   */
  generateQualityUrl(baseUrl: string, quality: StreamQuality): string {
    const qualityMap = {
      auto: '',
      fullhd: '#EXT-X-STREAM-INF:BANDWIDTH=8000000',
      hd: '#EXT-X-STREAM-INF:BANDWIDTH=5000000',
      sd: '#EXT-X-STREAM-INF:BANDWIDTH=2500000',
      mobile: '#EXT-X-STREAM-INF:BANDWIDTH=1500000',
    }

    return baseUrl
  }
}

export const streamService = new StreamService()
export default streamService
