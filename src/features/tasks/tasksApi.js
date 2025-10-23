import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { loadTasks, saveTasks } from '../../utils/localStorage'

export const tasksApi = createApi({
 reducerPath: 'tasksApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'https://jsonplaceholder.typicode.com/' 
  }),
  tagTypes: ['Task'],
  endpoints: (builder) => ({
    getTasks: builder.query({
      query: () => 'todos?_limit=10',
      providesTags: ['Task'],
      // COMBINE API + LOCAL TASKS
      transformResponse: (response) => {
        const apiTasks = response.map(task => ({
          id: task.id,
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
        body: { 
          title: newTask.title, 
          completed: false,
          userId: 1 
        },
      }),
      // APPEND TO LOCAL IMMEDIATELY
      async onQueryStarted(newTask, { dispatch, queryFulfilled }) {
        try {
          const { data: apiResponse } = await queryFulfilled
          
          const localTask = {
            id: Date.now(), 
            title: newTask.title,
            description: newTask.description || '',
            completed: false
          }
          
          const localTasks = loadTasks()
          saveTasks([...localTasks, localTask])
          
          dispatch(
            tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
              draft.unshift(localTask)
            })
          )
        } catch (error) {
          console.error('Add failed:', error)
        }
      },
      invalidatesTags: ['Task'],
    }),
  // EDIT - HYBRID UPDATE
    updateTask: builder.mutation({
      query: (task) => ({
        url: `todos/${task.id}`,
        method: 'PUT',
        body: { 
          id: task.id,
          title: task.title, 
          completed: task.completed,
          userId: 1 
        },
      }),
      async onQueryStarted(updatedTask, { dispatch, queryFulfilled }) {
        // IMMEDIATE LOCAL UPDATE
        const localTasks = loadTasks()
        const updatedLocalTasks = localTasks.map(task => 
          task.id === updatedTask.id ? updatedTask : task
        )
        saveTasks(updatedLocalTasks)
        
        // UPDATE CACHE INSTANTLY
        dispatch(
          tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
            const index = draft.findIndex(task => task.id === updatedTask.id)
            if (index !== -1) {
              draft[index] = updatedTask
            }
          })
        )
        
        try {
          await queryFulfilled
        } catch {
          // If API fails, local update stays  
        }
      },
      invalidatesTags: ['Task'],
    }),

    // DELETE - HYBRID DELETE
    deleteTask: builder.mutation({
      query: (id) => ({
        url: `todos/${id}`,
        method: 'DELETE',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        // IMMEDIATE LOCAL DELETE
        const localTasks = loadTasks()
        const updatedLocalTasks = localTasks.filter(task => task.id !== id)
        saveTasks(updatedLocalTasks)
        
        // UPDATE CACHE INSTANTLY
        dispatch(
          tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
            const index = draft.findIndex(task => task.id === id)
            if (index !== -1) {
              draft.splice(index, 1)
            }
          })
        )
        
        try {
          await queryFulfilled
        } catch {
          // If API fails, local delete stays
        }
      },
      invalidatesTags: ['Task'],
    }),
  }),
})

export const {
  useGetTasksQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi