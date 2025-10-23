import { configureStore } from '@reduxjs/toolkit'
import { tasksApi } from '../features/tasks/tasksApi'
import tasksReducer from '../features/tasks/tasksSlice'

export const store = configureStore({
  reducer: {
    [tasksApi.reducerPath]: tasksApi.reducer,
    tasks: tasksReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tasksApi.middleware),
})