import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { loadTasks, saveTasks } from '../../utils/localStorage'

export const tasksApi = createApi({
  reducerPath: 'tasksApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }),
  tagTypes: ['Task'],
  endpoints: (builder) => ({
    getTasks: builder.query({
      query: () => 'todos?_limit=10',
      providesTags: ['Task'],
      transformResponse: (response) => {
        const apiTasks = response.map(task => ({
          id: task.id.toString(),
          title: task.title,
          description: '',
          completed: task.completed
        }))
        
        const localTasks = loadTasks()
        return [...apiTasks, ...localTasks]
      },
    }),
    
    addTask: builder.mutation({
      query: (newTask) => ({
        url: 'todos',
        method: 'POST',
        body: { title: newTask.title, completed: false, userId: 1 },
      }),
      async onQueryStarted(newTask, { dispatch }) {
        const localTask = {
          id: `local_${Date.now()}`,
          title: newTask.title,
          description: newTask.description || '',
          completed: false
        }
        
        // ✅ SAFE UPDATE - NO CRASH!
        dispatch(
          tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
            if (draft && Array.isArray(draft)) {
              draft.unshift(localTask)
            }
          })
        )
        
        // SAVE LOCAL
        const localTasks = loadTasks()
        saveTasks([...localTasks, localTask])
      },
    }),

    updateTask: builder.mutation({
      query: (task) => ({
        url: `todos/${task.id}`,
        method: 'PUT',
        body: { id: task.id, title: task.title, completed: task.completed, userId: 1 },
      }),
      async onQueryStarted(updatedTask, { dispatch }) {
        dispatch(
          tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
            if (draft && Array.isArray(draft)) {
              const index = draft.findIndex(task => task.id === updatedTask.id)
              if (index !== -1) draft[index] = updatedTask
            }
          })
        )
        
        const localTasks = loadTasks()
        const updatedLocalTasks = localTasks.map(task => 
          task.id === updatedTask.id ? updatedTask : task
        )
        saveTasks(updatedLocalTasks)
      },
    }),

    deleteTask: builder.mutation({
      query: (id) => ({
        url: `todos/${id}`,
        method: 'DELETE',
      }),
      async onQueryStarted(id, { dispatch }) {
        dispatch(
          tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
            if (draft && Array.isArray(draft)) {
              const index = draft.findIndex(task => task.id === id)
              if (index !== -1) draft.splice(index, 1)
            }
          })
        )
        
        const localTasks = loadTasks()
        const updatedLocalTasks = localTasks.filter(task => task.id !== id)
        saveTasks(updatedLocalTasks)
      },
    }),
  }),
})

export const { 
  useGetTasksQuery, 
  useAddTaskMutation, 
  useUpdateTaskMutation, 
  useDeleteTaskMutation 
} = tasksApi