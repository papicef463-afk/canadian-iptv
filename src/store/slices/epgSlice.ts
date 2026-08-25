import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { EPGProgram, EPGFilter } from '@/types/epg'
import { epgService } from '@/services/epgService'

interface EPGState {
  programs: EPGProgram[]
  filteredPrograms: EPGProgram[]
  currentFilter: EPGFilter
  selectedProgram: EPGProgram | null
  availableYears: number[]
  availableCategories: string[]
  loading: boolean
  error: string | null
}

const initialState: EPGState = {
  programs: [],
  filteredPrograms: [],
  currentFilter: {},
  selectedProgram: null,
  availableYears: [],
  availableCategories: [],
  loading: false,
  error: null,
}

// Async thunks
export const loadEPGData = createAsyncThunk(
  'epg/loadData',
  async (xmlUrl: string, { rejectWithValue }) => {
    try {
      const response = await fetch(xmlUrl)
      const xmlContent = await response.text()
      const epgData = await epgService.parseXMLTV(xmlContent)

      // Flatten all programs
      const allPrograms = epgData.flatMap((data) => data.programs)
      return allPrograms
    } catch (error) {
      return rejectWithValue((error as Error).message)
    }
  }
)

const epgSlice = createSlice({
  name: 'epg',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<EPGFilter>) => {
      state.currentFilter = action.payload
      state.filteredPrograms = epgService.filterPrograms(state.programs, action.payload)
    },
    selectProgram: (state, action: PayloadAction<EPGProgram | null>) => {
      state.selectedProgram = action.payload
    },
    updateAvailableYears: (state) => {
      state.availableYears = epgService.getAvailableYears(state.programs)
    },
    updateAvailableCategories: (state) => {
      state.availableCategories = epgService.getCategories(state.programs)
    },
    filterByYear: (state, action: PayloadAction<number>) => {
      const filter: EPGFilter = {
        ...state.currentFilter,
        year: action.payload,
      }
      state.currentFilter = filter
      state.filteredPrograms = epgService.filterPrograms(state.programs, filter)
    },
    filterByDateRange: (state, action: PayloadAction<{ start: Date; end: Date }>) => {
      const filter: EPGFilter = {
        ...state.currentFilter,
        startDate: action.payload.start,
        endDate: action.payload.end,
      }
      state.currentFilter = filter
      state.filteredPrograms = epgService.filterPrograms(state.programs, filter)
    },
    filterByChannel: (state, action: PayloadAction<string>) => {
      const filter: EPGFilter = {
        ...state.currentFilter,
        channelId: action.payload,
      }
      state.currentFilter = filter
      state.filteredPrograms = epgService.filterPrograms(state.programs, filter)
    },
    filterByCategory: (state, action: PayloadAction<string>) => {
      const filter: EPGFilter = {
        ...state.currentFilter,
        category: action.payload,
      }
      state.currentFilter = filter
      state.filteredPrograms = epgService.filterPrograms(state.programs, filter)
    },
    searchPrograms: (state, action: PayloadAction<string>) => {
      const filter: EPGFilter = {
        ...state.currentFilter,
        searchQuery: action.payload,
      }
      state.currentFilter = filter
      state.filteredPrograms = epgService.filterPrograms(state.programs, filter)
    },
    clearFilter: (state) => {
      state.currentFilter = {}
      state.filteredPrograms = state.programs
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadEPGData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadEPGData.fulfilled, (state, action) => {
        state.loading = false
        state.programs = action.payload
        state.filteredPrograms = action.payload
        state.availableYears = epgService.getAvailableYears(action.payload)
        state.availableCategories = epgService.getCategories(action.payload)
      })
      .addCase(loadEPGData.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || 'Failed to load EPG data'
      })
  },
})

export const {
  setFilter,
  selectProgram,
  updateAvailableYears,
  updateAvailableCategories,
  filterByYear,
  filterByDateRange,
  filterByChannel,
  filterByCategory,
  searchPrograms,
  clearFilter,
  clearError,
} = epgSlice.actions

export default epgSlice.reducer
