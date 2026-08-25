import React from 'react'
import { useChannels } from '@/hooks'
import type { Channel } from '@/types/channel'

interface ChannelListProps {
  onChannelSelect: (channel: Channel) => void
  selectedChannelId?: string
}

export const ChannelList: React.FC<ChannelListProps> = ({
  onChannelSelect,
  selectedChannelId,
}) => {
  const { channels, loading, error } = useChannels()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading channels...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 text-red-500">
        <p className="font-semibold">Error loading channels</p>
        <p className="text-sm">{error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-1">
      {channels.map((channel) => (
        <button
          key={channel.id}
          onClick={() => onChannelSelect(channel)}
          className={`w-full px-4 py-3 text-left rounded transition ${
            selectedChannelId === channel.id
              ? 'bg-blue-600 text-white'
              : 'text-gray-300 hover:bg-gray-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {channel.logo && (
              <img
                src={channel.logo}
                alt={channel.name}
                className="w-6 h-6 rounded object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{channel.name}</p>
              {channel.category && (
                <p className="text-xs text-gray-500">{channel.category}</p>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
