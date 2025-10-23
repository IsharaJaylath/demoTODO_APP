import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import TaskForm from '../organism/TaskForm'
import { useAddTaskMutation } from '../../../features/tasks/tasksApi'

vi.mock('../../../features/tasks/tasksApi')

describe('TaskForm', () => {
  const mockOnSuccess = vi.fn()
  const mockAddTask = vi.fn()

  beforeEach(() => {
    useAddTaskMutation.mockReturnValue([mockAddTask, {}])
    mockAddTask.mockResolvedValue({ unwrap: vi.fn().mockResolvedValue({}) })
  })

  it('renders form fields', () => {
    render(<TaskForm onSuccess={mockOnSuccess} />)
    expect(screen.getByLabelText('Title *')).toBeInTheDocument()
    expect(screen.getByLabelText('Description')).toBeInTheDocument()
  })

  it('shows validation error for empty title', async () => {
    render(<TaskForm onSuccess={mockOnSuccess} />)
    fireEvent.click(screen.getByRole('button', { name: 'Add Task' }))
    await waitFor(() => {
      expect(screen.getByText('Title is required!')).toBeInTheDocument()
    })
  })

  it('submits valid form and calls onSuccess', async () => {
    render(<TaskForm onSuccess={mockOnSuccess} />)
    fireEvent.change(screen.getByLabelText('Title *'), { target: { value: 'Buy Milk' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add Task' }))
    
    await waitFor(() => {
      expect(mockOnSuccess).toHaveBeenCalled()
    })
  })
})