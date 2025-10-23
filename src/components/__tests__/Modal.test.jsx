import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Modal from '../organism/Modal'

describe('Modal', () => {
  const mockOnClose = vi.fn()
  const mockOnConfirm = vi.fn()

  it('does not render when isOpen is false', () => {
    const { container } = render(
      <Modal isOpen={false} onClose={mockOnClose} onConfirm={mockOnConfirm}>
        Content
      </Modal>
    )
    expect(container.firstChild).toBeNull()
  })

  it('renders modal when isOpen is true', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} onConfirm={mockOnConfirm}>
        <p>Test Content</p>
      </Modal>
    )
    expect(screen.getByText('Test Content')).toBeInTheDocument()
    expect(screen.getByText('Cancel')).toBeInTheDocument()
  })

  it('calls onClose when clicking overlay', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} onConfirm={mockOnConfirm}>
        Content
      </Modal>
    )
    fireEvent.click(screen.getByTestId('modal-overlay'))
    expect(mockOnClose).toHaveBeenCalled()
  })

  it('calls onConfirm when clicking confirm button', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} onConfirm={mockOnConfirm}>
        Content
      </Modal>
    )
    fireEvent.click(screen.getByText('Delete Task'))
    expect(mockOnConfirm).toHaveBeenCalled()
  })
})