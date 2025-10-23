import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TaskItem } from '../organism'
import { useDeleteTaskMutation } from '../../../features/tasks/tasksApi'

vi.mock('../../../features/tasks/tasksApi')

describe('TaskItem', () => {
  const mockTask = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    completed: false
  }
  const mockDeleteTask = vi.fn()

  beforeEach(() => {
    useDeleteTaskMutation.mockReturnValue([mockDeleteTask, {}])
    mockDeleteTask.mockResolvedValue({ unwrap: vi.fn().mockResolvedValue({}) })
  })

  it('renders task title and description', () => {
    render(<TaskItem task={mockTask} index={0} />)
    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
  })

  it('opens delete modal on delete click', async () => {
    render(<TaskItem task={mockTask} index={0} />)
    fireEvent.click(screen.getByRole('button', { name: /delete/i }))
    
    // Check modal opens (you'd need to render Modal in test)
    expect(screen.getByText('Delete Task')).toBeInTheDocument()
  })

  it('shows completed badge for completed task', () => {
    render(<TaskItem task={{ ...mockTask, completed: true }} index={0} />)
    expect(screen.getByText('✓ Completed')).toBeInTheDocument()
  })
})