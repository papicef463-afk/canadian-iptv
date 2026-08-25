import type { StreamQuality, PlaybackState } from './stream'

export interface PlayerConfig {
  autoplay: boolean
  muted: boolean
  preload: 'auto' | 'metadata' | 'none'
  controls: boolean
  width: number | string
  height: number | string
  aspectRatio: string
  playbackRates: number[]
  defaultQuality: StreamQuality
  subtitles?: SubtitleTrack[]
  poster?: string
}

export interface SubtitleTrack {
  src: string
  srclang: string
  label: string
  kind: 'subtitles' | 'captions' | 'descriptions' | 'metadata'
}

export interface PlayerState extends PlaybackState {
  isLoading: boolean
  error?: string
  currentChannel?: string
}

export interface PlayerContextValue {
  state: PlayerState
  play: () => void
  pause: () => void
  stop: () => void
  seek: (time: number) => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  toggleFullscreen: () => void
  setQuality: (quality: StreamQuality) => void
  setPlaybackRate: (rate: number) => void
}

export interface VideoJsOptions {
  autoplay: boolean
  controls: boolean
  responsive: boolean
  fluid: boolean
  preload: 'auto' | 'metadata' | 'none'
  html5: {
    hls?: {
      overrideNative: boolean
      smoothQualitySwitching: boolean
    }
  }
}
