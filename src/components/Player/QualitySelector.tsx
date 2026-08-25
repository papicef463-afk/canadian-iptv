import React from 'react'
import { usePlayer } from '@/hooks'

export const QualitySelector: React.FC = () => {
  const { quality, setQuality } = usePlayer()
  const [isOpen, setIsOpen] = React.useState(false)

  const qualities = [
    { label: 'Auto (Adaptive)', value: 'auto' },
    { label: 'Full HD (1080p)', value: 'fullhd' },
    { label: 'HD (720p)', value: 'hd' },
    { label: 'SD (480p)', value: 'sd' },
    { label: 'Mobile (360p)', value: 'mobile' },
  ]

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition text-sm"
      >
        Quality: {quality.toUpperCase()}
        <svg
          className={`w-4 h-4 inline ml-2 transition transform ${isOpen ? 'rotate-180' : ''}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-1 bg-gray-900 rounded shadow-lg z-10">
          {qualities.map((q) => (
            <button
              key={q.value}
              onClick={() => {
                setQuality(q.value as any)
                setIsOpen(false)
              }}
              className={`block w-full text-left px-4 py-2 text-sm transition ${
                quality === q.value
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
