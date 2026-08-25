import { useAppDispatch, useAppSelector } from './useAppDispatch'
import { setTheme, toggleTheme, toggleSidebar, setEPGPanelOpen, toggleFullscreenMode } from '@/store/slices/uiSlice'

export function useUI() {
  const dispatch = useAppDispatch()
  const ui = useAppSelector((state) => state.ui)

  const setThemeMode = (theme: 'light' | 'dark' | 'system') => {
    dispatch(setTheme(theme))
  }

  const toggleThemeMode = () => {
    dispatch(toggleTheme())
  }

  const toggleSidebarOpen = () => {
    dispatch(toggleSidebar())
  }

  const setEPGOpen = (open: boolean) => {
    dispatch(setEPGPanelOpen(open))
  }

  const setFullscreen = (fullscreen: boolean) => {
    dispatch(toggleFullscreenMode(fullscreen))
  }

  return {
    ...ui,
    setTheme: setThemeMode,
    toggleTheme: toggleThemeMode,
    toggleSidebar: toggleSidebarOpen,
    setEPGPanelOpen: setEPGOpen,
    setFullscreenMode: setFullscreen,
  }
}
