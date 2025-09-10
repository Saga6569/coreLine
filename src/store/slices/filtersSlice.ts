import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { NewsCategory } from '../../types'

interface FiltersState {
  selectedCategory: NewsCategory
}

const initialState: FiltersState = {
  selectedCategory: 'ALL'
}

export const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<NewsCategory>) => {
      state.selectedCategory = action.payload
    }
  }
})

export const { setCategory } = filtersSlice.actions
export default filtersSlice.reducer
