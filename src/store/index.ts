import { configureStore } from '@reduxjs/toolkit'
import channelReducer from './slices/channelSlice'
import epgReducer from './slices/epgSlice'
import playerReducer from './slices/playerSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    channels: channelReducer,
    epg: epgReducer,
    player: playerReducer,
    ui: uiReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
