import { useSelector, useDispatch } from 'react-redux'
import { setCategory } from '../store/slices/filtersSlice'
import type { NewsCategory } from '../types'
import type { RootState } from '../store'

export const useFilters = () => {
  const dispatch = useDispatch()
  const selectedCategory = useSelector((state: RootState) => state.filters.selectedCategory)

  const handleCategoryChange = (category: NewsCategory) => {
    dispatch(setCategory(category))
  }

  return {
    selectedCategory,
    handleCategoryChange,
  }
}
