import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { useGetTasksQuery } from '../../features/tasks/tasksApi'
import TasksPage from '../TasksPage'

vi.mock('../../features/tasks/tasksApi')

describe('TasksPage', () => {
  const mockTasks = [
    { id: 1, title: 'Task 1', completed: false }
  ]

  beforeEach(() => {
    useGetTasksQuery.mockReturnValue({
      data: mockTasks,
      isLoading: false
    })
  })

  it('renders task count', () => {
    render(
      <MemoryRouter>
        <TasksPage />
      </MemoryRouter>
    )
    expect(screen.getByText('All Tasks (1)')).toBeInTheDocument()
  })

  it('renders add task button', () => {
    render(
      <MemoryRouter>
        <TasksPage />
      </MemoryRouter>
    )
    expect(screen.getByText('➕ Add New Task')).toBeInTheDocument()
  })

  it('shows loading when isLoading', () => {
    useGetTasksQuery.mockReturnValue({ data: [], isLoading: true })
    render(
      <MemoryRouter>
        <TasksPage />
      </MemoryRouter>
    )
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })
})