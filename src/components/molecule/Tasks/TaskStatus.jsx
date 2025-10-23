import React from 'react'
import { Badge } from '../../atoms'

const TaskStatus = React.memo(({ completed }) => (
  <Badge variant={completed ? 'success' : 'warning'}>
    {completed ? 'Completed' : 'Pending'}
  </Badge>
))

TaskStatus.displayName = 'TaskStatus'
export default TaskStatus