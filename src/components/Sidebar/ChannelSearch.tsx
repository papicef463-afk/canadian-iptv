import React from 'react'
import { useChannels } from '@/hooks'

interface ChannelSearchProps {
  onSearch: (query: string) => void
}

export const ChannelSearch: React.FC<ChannelSearchProps> = ({ onSearch }) => {
  const [query, setQuery] = React.useState('')
  const { searchChannels } = useChannels()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value
    setQuery(newQuery)
    onSearch(newQuery)
    if (newQuery.trim()) {
      searchChannels(newQuery)
    }
  }

  const handleClear = () => {
    setQuery('')
    onSearch('')
  }

  return (
    <div className="relative">
      <div className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded">
        <svg
          className="w-5 h-5 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search channels..."
          className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-sm"
        />
        {query && (
          <button
            onClick={handleClear}
            className="text-gray-500 hover:text-gray-300 transition"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
