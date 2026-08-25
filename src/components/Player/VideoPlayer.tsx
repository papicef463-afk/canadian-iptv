import React from 'react'
import { usePlayer } from '@/hooks'
import { formatTime } from '@/utils/dateUtils'

interface VideoPlayerProps {
  channelUrl: string
  channelName: string
  onReady?: () => void
  onError?: (error: string) => void
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  channelUrl,
  channelName,
  onReady,
  onError,
}) => {
  const videoRef = React.useRef<HTMLVideoElement>(null)
  const { isPlaying, currentTime, duration, volume, isMuted, isFullscreen } = usePlayer()

  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.src = channelUrl
      videoRef.current.load()
    }
  }, [channelUrl])

  const handlePlay = () => {
    videoRef.current?.play()
  }

  const handlePause = () => {
    videoRef.current?.pause()
  }

  const handleVolumeChange = (newVolume: number) => {
    if (videoRef.current) {
      videoRef.current.volume = newVolume
    }
  }

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
    }
  }

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden group">
      <video
        ref={videoRef}
        className="w-full h-full"
        controls
        crossOrigin="anonymous"
        onError={(e) => {
          const error = e.currentTarget.error
          onError?.(error?.message || 'Failed to load stream')
        }}
        onLoadedMetadata={onReady}
      />

      {/* Channel Info Overlay */}
      <div className="absolute top-4 left-4 bg-black/60 px-3 py-2 rounded text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="font-semibold">{channelName}</p>
      </div>
    </div>
  )
}
