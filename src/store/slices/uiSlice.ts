import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type Theme = 'light' | 'dark' | 'system'

interface UIState {
  theme: Theme
  sidebarOpen: boolean
  epgPanelOpen: boolean
  settingsPanelOpen: boolean
  fullscreenMode: boolean
  showChannelInfo: boolean
  showEPGTimeline: boolean
}

const initialState: UIState = {
  theme: (localStorage.getItem('theme') as Theme) || 'dark',
  sidebarOpen: true,
  epgPanelOpen: true,
  settingsPanelOpen: false,
  fullscreenMode: false,
  showChannelInfo: true,
  showEPGTimeline: true,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload
      localStorage.setItem('theme', action.payload)
      
      // Apply theme to document
      const html = document.documentElement
      if (action.payload === 'dark') {
        html.classList.add('dark')
      } else {
        html.classList.remove('dark')
      }
    },
    toggleTheme: (state) => {
      const themes: Theme[] = ['light', 'dark', 'system']
      const currentIndex = themes.indexOf(state.theme)
      const nextTheme = themes[(currentIndex + 1) % themes.length]
      state.theme = nextTheme
      localStorage.setItem('theme', nextTheme)
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload
    },
    toggleEPGPanel: (state) => {
      state.epgPanelOpen = !state.epgPanelOpen
    },
    setEPGPanelOpen: (state, action: PayloadAction<boolean>) => {
      state.epgPanelOpen = action.payload
    },
    toggleSettingsPanel: (state) => {
      state.settingsPanelOpen = !state.settingsPanelOpen
    },
    setSettingsPanelOpen: (state, action: PayloadAction<boolean>) => {
      state.settingsPanelOpen = action.payload
    },
    setFullscreenMode: (state, action: PayloadAction<boolean>) => {
      state.fullscreenMode = action.payload
      if (action.payload) {
        state.sidebarOpen = false
        state.epgPanelOpen = false
      }
    },
    toggleChannelInfo: (state) => {
      state.showChannelInfo = !state.showChannelInfo
    },
    toggleEPGTimeline: (state) => {
      state.showEPGTimeline = !state.showEPGTimeline
    },
  },
})

export const {
  setTheme,
  toggleTheme,
  toggleSidebar,
  setSidebarOpen,
  toggleEPGPanel,
  setEPGPanelOpen,
  toggleSettingsPanel,
  setSettingsPanelOpen,
  setFullscreenMode,
  toggleChannelInfo,
  toggleEPGTimeline,
} = uiSlice.actions

export default uiSlice.reducer
