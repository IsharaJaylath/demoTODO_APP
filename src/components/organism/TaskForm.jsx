import React, { useState, useCallback } from 'react'
import { FormField } from '../molecule'
import { Button } from '../atoms'
import { useAddTaskMutation } from '../../features/tasks/tasksApi'

const TaskForm = React.memo(({ onSuccess }) => {
  const [addTask] = useAddTaskMutation()
  const [formData, setFormData] = useState({ title: '', description: '' })
  const [error, setError] = useState('') // ✅ NEW: ERROR STATE

  const handleChange = useCallback((field) => {
    console.log('Typing:', field)
    setFormData(prev => ({ ...prev, ...field }))
    if (error) setError('') // ✅ CLEAR ERROR ON TYPE
  }, [error])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    console.log('Submitting:', formData)
    
    // ✅ VALIDATION - 3 LINES
    if (!formData.title.trim()) {
      setError('Title is required!')
      return
    }
    
    // ✅ CLEAR ERROR
    setError('')
    
    try {
      await addTask({ 
        title: formData.title.trim(), 
        description: formData.description.trim() 
      }).unwrap()
      
      console.log('Added successfully!')
      onSuccess?.()
      setFormData({ title: '', description: '' })
    } catch (error) {
      console.error('Failed to add task:', error)
    }
  }, [formData, addTask, onSuccess])

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <FormField
        label="Title *"
        name="title"
        value={formData.title}
        onChange={handleChange}
      />
      <FormField
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
      />
      <Button type="submit">Add Task</Button>
      
      {/* ✅ ERROR MESSAGE - 2 LINES */}
      {error && (
        <div style={{ color: 'red', marginTop: '8px', fontSize: '14px' }}>
          {error}
        </div>
      )}
    </form>
  )
})

export default TaskForm