import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  filter: 'all',
  sort: 'title',
  search: '',
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload
    },
    setSort: (state, action) => {
      state.sort = action.payload
    },
    setSearch: (state, action) => {
      state.search = action.payload
    },
  },
})

export const { setFilter, setSort, setSearch } = tasksSlice.actions
export default tasksSlice.reducer