import React from 'react'
import { useUI } from '@/hooks'

interface MainLayoutProps {
  sidebar: React.ReactNode
  main: React.ReactNode
  epgPanel?: React.ReactNode
}

export const MainLayout: React.FC<MainLayoutProps> = ({ sidebar, main, epgPanel }) => {
  const { sidebarOpen, epgPanelOpen, theme } = useUI()

  return (
    <div className={`h-screen flex flex-col ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <div className="w-80 bg-gray-900 border-r border-gray-800 overflow-y-auto">
            {sidebar}
          </div>
        )}

        {/* Main Player Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-hidden">{main}</div>
        </div>

        {/* EPG Panel */}
        {epgPanelOpen && epgPanel && (
          <div className="w-96 bg-gray-900 border-l border-gray-800 overflow-y-auto">
            {epgPanel}
          </div>
        )}
      </div>
    </div>
  )
}
