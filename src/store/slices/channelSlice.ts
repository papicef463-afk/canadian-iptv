import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { Channel, StreamQuality } from '@/types'
import { iptvOrgService } from '@/services/iptvOrgService'

interface ChannelState {
  channels: Channel[]
  selectedChannel: Channel | null
  favorites: Channel[]
  searchQuery: string
  selectedCategory: string | null
  loading: boolean
  error: string | null
}

const initialState: ChannelState = {
  channels: [],
  selectedChannel: null,
  favorites: [],
  searchQuery: '',
  selectedCategory: null,
  loading: false,
  error: null,
}

// Async thunks
export const fetchCanadianChannels = createAsyncThunk(
  'channels/fetchCanadian',
  async (_, { rejectWithValue }) => {
    try {
      const channels = await iptvOrgService.getCanadianChannels()
      return channels
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const searchChannels = createAsyncThunk(
  'channels/search',
  async (query: string, { rejectWithValue }) => {
    try {
      const results = await iptvOrgService.searchChannels(query)
      return results
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

export const getChannelsByCategory = createAsyncThunk(
  'channels/getByCategory',
  async (category: string, { rejectWithValue }) => {
    try {
      const channels = await iptvOrgService.getChannelsByCategory(category)
      return channels
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

const channelSlice = createSlice({
  name: 'channels',
  initialState,
  reducers: {
    selectChannel: (state, action: PayloadAction<Channel>) => {
      state.selectedChannel = action.payload
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload
    },
    addToFavorites: (state, action: PayloadAction<Channel>) => {
      const channel = action.payload
      channel.isFavorite = true
      if (!state.favorites.find((ch) => ch.id === channel.id)) {
        state.favorites.push(channel)
      }
    },
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      const channelId = action.payload
      state.favorites = state.favorites.filter((ch) => ch.id !== channelId)
      const channel = state.channels.find((ch) => ch.id === channelId)
      if (channel) {
        channel.isFavorite = false
      }
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCanadianChannels.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCanadianChannels.fulfilled, (state, action) => {
        state.loading = false
        state.channels = action.payload
      })
      .addCase(fetchCanadianChannels.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || 'Failed to fetch channels'
      })
      .addCase(searchChannels.pending, (state) => {
        state.loading = true
      })
      .addCase(searchChannels.fulfilled, (state, action) => {
        state.loading = false
        state.channels = action.payload
      })
      .addCase(searchChannels.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || 'Search failed'
      })
      .addCase(getChannelsByCategory.pending, (state) => {
        state.loading = true
      })
      .addCase(getChannelsByCategory.fulfilled, (state, action) => {
        state.loading = false
        state.channels = action.payload
      })
      .addCase(getChannelsByCategory.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || 'Failed to fetch channels'
      })
  },
})

export const {
  selectChannel,
  setSearchQuery,
  setSelectedCategory,
  addToFavorites,
  removeFromFavorites,
  clearError,
} = channelSlice.actions

export default channelSlice.reducer
