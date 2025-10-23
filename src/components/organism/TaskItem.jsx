import React, { useState } from 'react'
import { Draggable } from '@hello-pangea/dnd'
import { FormField } from '../molecule'
import {Button} from '../atoms'
import { Checkbox } from '../atoms'
import { useUpdateTaskMutation, useDeleteTaskMutation } from '../../features/tasks/tasksApi'
import { useEffect } from 'react'
import Modal from './Modal'

const TaskItem = ({ task,index }) => {
  const [updateTask] = useUpdateTaskMutation()
  const [deleteTask] = useDeleteTaskMutation()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [formData, setFormData] = useState({ ...task })

 const handleSave = async () => {
  try {
        setIsEditing(false) 
    await updateTask(formData).unwrap()
  } catch (error) {
    console.error('Save failed:', error)
  }
}

  const handleChange = (field) => {
    setFormData(prev => ({ ...prev, ...field }))
  }

  const handleDelete = () => {
    console.log('🗑️ OPEN DELETE MODAL')
    setShowDeleteModal(true)
  }

 const confirmDelete = async () => {
    console.log('CONFIRM DELETE:', task.id)
    await deleteTask(task.id).unwrap()
    setShowDeleteModal(false)
  }


  if (isEditing) {
    return (
      <div className="task-item editing">
        <FormField
          label="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        <FormField
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          type="textarea"
        />
        <div className="form-group">
          <Checkbox
            checked={formData.completed}
            onChange={(e) => handleChange({ completed: e.target.checked })}
            label="Completed"
          />
        </div>
        <div className="task-actions">
          <Button variant="success" size="sm" onClick={handleSave}>
            ✓ Save
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
        </div>
      </div>
    )
  }

  return (
   <Draggable draggableId={String(task.id)} index={index}>
  {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps} // ✅ DRAG HANDLE (whole card)
          className={`task-item ${snapshot.isDragging ? 'dragging' : ''}`}
          style={{
            ...provided.draggableProps.style,
            background: snapshot.isDragging ? '#eff6ff' : 'white', // BLUE GLOW
            boxShadow: snapshot.isDragging ? '0 10px 20px rgba(0,0,0,0.1)' : 'none'
          }}
        >
             <div className="task-item">
      <div className="task-header">
        <div>
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
        </div>
        <span className={`badge badge--${task.completed ? 'completed' : 'pending'}`}>
          {task.completed ? '✓ Completed' : '⏳ Pending'}
        </span>
      </div>
      
      <div className="task-actions">
        <Button variant="secondary" size="sm" onClick={() => setIsEditing(true)}>
          ✏️ Edit
        </Button>
        <Button variant="danger" size="sm" onClick={handleDelete}>
          🗑️ Delete
        </Button>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Task"
        onConfirm={confirmDelete}
      >
        <p>
          Are you sure you want to delete <strong>"{task.title}"</strong>?
        </p>
        <p style={{ color: '#6b7280', fontSize: '14px' }}>
          This action cannot be undone.
        </p>
      </Modal>
    </div>
        </div>
      )}
    </Draggable>
  )
}

export default TaskItem