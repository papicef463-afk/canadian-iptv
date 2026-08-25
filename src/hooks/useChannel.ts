import { useState, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './useAppDispatch'
import {
  fetchCanadianChannels,
  searchChannels as searchChannelsAction,
  getChannelsByCategory,
  selectChannel,
  addToFavorites,
  removeFromFavorites,
} from '@/store/slices/channelSlice'
import type { Channel } from '@/types/channel'

export function useChannels() {
  const dispatch = useAppDispatch()
  const { channels, selectedChannel, favorites, loading, error } = useAppSelector(
    (state) => state.channels
  )

  useEffect(() => {
    dispatch(fetchCanadianChannels())
  }, [dispatch])

  const selectCh = (channel: Channel) => {
    dispatch(selectChannel(channel))
  }

  const searchChannels = (query: string) => {
    dispatch(searchChannelsAction(query))
  }

  const getByCategory = (category: string) => {
    dispatch(getChannelsByCategory(category))
  }

  const addFavorite = (channel: Channel) => {
    dispatch(addToFavorites(channel))
  }

  const removeFavorite = (channelId: string) => {
    dispatch(removeFromFavorites(channelId))
  }

  return {
    channels,
    selectedChannel,
    favorites,
    loading,
    error,
    selectChannel: selectCh,
    searchChannels,
    getByCategory,
    addFavorite,
    removeFavorite,
  }
}
