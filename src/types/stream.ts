export interface StreamSource {
  id: string
  url: string
  protocol: 'hls' | 'dash' | 'http' | 'rtmp'
  quality: StreamQuality
  bitrate?: number
  resolution?: string
  fps?: number
  codec?: string
  headers?: Record<string, string>
  isWorking?: boolean
  lastChecked?: number
}

export interface StreamingError {
  code: string
  message: string
  severity: 'critical' | 'warning' | 'info'
  timestamp: number
  details?: Record<string, any>
}

export interface PlaybackState {
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  isFullscreen: boolean
  playbackRate: number
  quality: StreamQuality
}

export interface StreamStats {
  bitrate: number
  fps: number
  droppedFrames: number
  bandwidth: number
  latency: number
  bufferHealth: number // 0-1
}

export type StreamQuality = 'auto' | 'hd' | 'fullhd' | 'sd' | 'mobile'
