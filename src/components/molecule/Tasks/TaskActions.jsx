import React from 'react'
import { Button } from '../../atoms'

const TaskActions = React.memo(({ onEdit, onDelete }) => (
  <div className="task-actions">
    <Button variant="secondary" size="sm" onClick={onEdit}>
      Edit
    </Button>
    <Button variant="danger" size="sm" onClick={onDelete}>
      Delete
    </Button>
  </div>
))

TaskActions.displayName = 'TaskActions'
export default TaskActions