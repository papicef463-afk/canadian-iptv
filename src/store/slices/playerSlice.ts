import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { PlaybackState } from '@/types/stream'
import type { StreamQuality } from '@/types/channel'

interface PlayerState extends PlaybackState {
  isLoading: boolean
  error: string | null
  currentChannelId: string | null
  bufferedTime: number
  averageBitrate: number
}

const initialState: PlayerState = {
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 1,
  isMuted: false,
  isFullscreen: false,
  playbackRate: 1,
  quality: 'auto',
  isLoading: false,
  error: null,
  currentChannelId: null,
  bufferedTime: 0,
  averageBitrate: 0,
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    play: (state) => {
      state.isPlaying = true
      state.error = null
    },
    pause: (state) => {
      state.isPlaying = false
    },
    stop: (state) => {
      state.isPlaying = false
      state.currentTime = 0
      state.currentChannelId = null
    },
    seek: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload
    },
    setDuration: (state, action: PayloadAction<number>) => {
      state.duration = action.payload
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = Math.max(0, Math.min(1, action.payload))
      if (action.payload > 0) {
        state.isMuted = false
      }
    },
    toggleMute: (state) => {
      state.isMuted = !state.isMuted
    },
    toggleFullscreen: (state) => {
      state.isFullscreen = !state.isFullscreen
    },
    setQuality: (state, action: PayloadAction<StreamQuality>) => {
      state.quality = action.payload
    },
    setPlaybackRate: (state, action: PayloadAction<number>) => {
      state.playbackRate = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      if (action.payload) {
        state.isPlaying = false
      }
    },
    setCurrentChannel: (state, action: PayloadAction<string>) => {
      state.currentChannelId = action.payload
      state.currentTime = 0
      state.error = null
    },
    updateBufferedTime: (state, action: PayloadAction<number>) => {
      state.bufferedTime = action.payload
    },
    updateBitrate: (state, action: PayloadAction<number>) => {
      state.averageBitrate = action.payload
    },
  },
})

export const {
  play,
  pause,
  stop,
  seek,
  setDuration,
  setVolume,
  toggleMute,
  toggleFullscreen,
  setQuality,
  setPlaybackRate,
  setLoading,
  setError,
  setCurrentChannel,
  updateBufferedTime,
  updateBitrate,
} = playerSlice.actions

export default playerSlice.reducer
