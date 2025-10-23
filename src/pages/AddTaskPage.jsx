import React from 'react'
import { useNavigate } from 'react-router-dom'
import { TaskForm,Button } from '../components'

const AddTaskPage = () => {
  const navigate = useNavigate()

  const handleSuccess = () => {
    console.log('Navigation success!') // DEBUG
    navigate('/tasks')
  }

  return (
    <div style={{ padding: '20px' ,alignItems:'center'}}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '20px', 
      }}>
        <h2>Add New Task</h2>
        <Button 
          variant="secondary" 
          onClick={() => navigate('/tasks')}
          style={{ padding: '8px 16px' }}
        >
          Back to Tasks
        </Button>
      </div>
      
      <TaskForm onSuccess={handleSuccess} />
    </div>
  )
}

export default AddTaskPage