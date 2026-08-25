import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './useAppDispatch'
import {
  setFilter,
  filterByYear,
  filterByDateRange,
  filterByChannel,
  filterByCategory,
  searchPrograms,
  clearFilter,
  loadEPGData,
  selectProgram,
} from '@/store/slices/epgSlice'
import type { EPGFilter, EPGProgram } from '@/types/epg'

export function useEPG(xmlUrl?: string) {
  const dispatch = useAppDispatch()
  const { programs, filteredPrograms, currentFilter, selectedProgram, availableYears, loading, error } =
    useAppSelector((state) => state.epg)

  useEffect(() => {
    if (xmlUrl) {
      dispatch(loadEPGData(xmlUrl))
    }
  }, [xmlUrl, dispatch])

  const setEPGFilter = (filter: EPGFilter) => {
    dispatch(setFilter(filter))
  }

  const filterYear = (year: number) => {
    dispatch(filterByYear(year))
  }

  const filterDateRange = (start: Date, end: Date) => {
    dispatch(filterByDateRange({ start, end }))
  }

  const filterChannel = (channelId: string) => {
    dispatch(filterByChannel(channelId))
  }

  const filterCategory = (category: string) => {
    dispatch(filterByCategory(category))
  }

  const search = (query: string) => {
    dispatch(searchPrograms(query))
  }

  const clear = () => {
    dispatch(clearFilter())
  }

  const select = (program: EPGProgram | null) => {
    dispatch(selectProgram(program))
  }

  return {
    programs,
    filteredPrograms,
    currentFilter,
    selectedProgram,
    availableYears,
    loading,
    error,
    setFilter: setEPGFilter,
    filterByYear: filterYear,
    filterByDateRange,
    filterByChannel: filterChannel,
    filterByCategory,
    search,
    clearFilter: clear,
    selectProgram: select,
  }
}
