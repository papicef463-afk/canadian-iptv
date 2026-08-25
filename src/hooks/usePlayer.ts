import { useAppDispatch, useAppSelector } from './useAppDispatch'
import {
  play,
  pause,
  stop,
  seek,
  setVolume,
  toggleMute,
  toggleFullscreen,
  setQuality,
  setPlaybackRate,
  setLoading,
  setError,
  setCurrentChannel,
} from '@/store/slices/playerSlice'
import type { StreamQuality } from '@/types/channel'

export function usePlayer() {
  const dispatch = useAppDispatch()
  const playerState = useAppSelector((state) => state.player)

  const playVideo = () => dispatch(play())
  const pauseVideo = () => dispatch(pause())
  const stopVideo = () => dispatch(stop())
  const seekTo = (time: number) => dispatch(seek(time))
  const setVol = (volume: number) => dispatch(setVolume(volume))
  const muteToggle = () => dispatch(toggleMute())
  const fullscreenToggle = () => dispatch(toggleFullscreen())
  const setStreamQuality = (quality: StreamQuality) => dispatch(setQuality(quality))
  const setRate = (rate: number) => dispatch(setPlaybackRate(rate))
  const setIsLoading = (loading: boolean) => dispatch(setLoading(loading))
  const setErr = (error: string | null) => dispatch(setError(error))
  const setChannel = (channelId: string) => dispatch(setCurrentChannel(channelId))

  return {
    ...playerState,
    play: playVideo,
    pause: pauseVideo,
    stop: stopVideo,
    seek: seekTo,
    setVolume: setVol,
    toggleMute: muteToggle,
    toggleFullscreen: fullscreenToggle,
    setQuality: setStreamQuality,
    setPlaybackRate: setRate,
    setLoading: setIsLoading,
    setError: setErr,
    setCurrentChannel: setChannel,
  }
}
