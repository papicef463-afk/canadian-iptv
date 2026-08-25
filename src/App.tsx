import React, { Suspense } from 'react'
import { Provider } from 'react-redux'
import { store } from '@/store'
import { Navigation } from '@/components/Header/Navigation'
import { MainLayout } from '@/components/Layout/MainLayout'
import { ChannelList } from '@/components/Sidebar/ChannelList'
import { ChannelSearch } from '@/components/Sidebar/ChannelSearch'
import { FavoritesPanel } from '@/components/Sidebar/FavoritesPanel'
import { PlayerContainer } from '@/components/Player'
import { useChannels, useUI } from '@/hooks'
import type { Channel } from '@/types/channel'

const AppContent: React.FC = () => {
  const [selectedChannel, setSelectedChannel] = React.useState<Channel | null>(null)
  const [searchQuery, setSearchQuery] = React.useState('')
  const { channels } = useChannels()

  const displayedChannels = searchQuery
    ? channels.filter((ch) =>
        ch.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : channels

  return (
    <div className="h-screen flex flex-col bg-gray-950 text-white">
      <Navigation />

      <MainLayout
        sidebar={
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-800">
              <ChannelSearch onSearch={setSearchQuery} />
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="p-4">
                <h2 className="text-sm font-semibold text-gray-400 mb-3">FAVORITES</h2>
                <FavoritesPanel
                  onChannelSelect={setSelectedChannel}
                  selectedChannelId={selectedChannel?.id}
                />
              </div>

              <div className="px-4 py-2">
                <h2 className="text-sm font-semibold text-gray-400 mb-3">ALL CHANNELS</h2>
                <ChannelList
                  onChannelSelect={setSelectedChannel}
                  selectedChannelId={selectedChannel?.id}
                />
              </div>
            </div>
          </div>
        }
        main={
          selectedChannel ? (
            <div className="w-full h-full">
              <PlayerContainer
                channelUrl={selectedChannel.url}
                channelName={selectedChannel.name}
              />
            </div>
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-gray-900">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Select a Channel</h2>
                <p className="text-gray-400">Choose a channel from the list to start watching</p>
              </div>
            </div>
          )
        }
      />
    </div>
  )
}

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
        <AppContent />
      </Suspense>
    </Provider>
  )
}

export default App
