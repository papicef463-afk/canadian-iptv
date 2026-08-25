import React from 'react'
import { VideoPlayer } from './VideoPlayer'
import { PlayerControls } from './Controls'

interface PlayerContainerProps {
  channelUrl: string
  channelName: string
}

export const PlayerContainer: React.FC<PlayerContainerProps> = ({ channelUrl, channelName }) => {
  const [error, setError] = React.useState<string | null>(null)

  return (
    <div className="relative w-full h-full">
      {error ? (
        <div className="flex items-center justify-center w-full h-full bg-black text-red-500">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">Stream Error</h3>
            <p className="text-sm mb-4">{error}</p>
            <button
              onClick={() => setError(null)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Retry
            </button>
          </div>
        </div>
      ) : (
        <div className="group relative w-full h-full">
          <VideoPlayer
            channelUrl={channelUrl}
            channelName={channelName}
            onError={setError}
          />
          <PlayerControls />
        </div>
      )}
    </div>
  )
}
