import React from 'react';
import { Outlet } from 'react-router-dom';

const TaskLayout = () => (
  <div className="task-layout">
    <header className="task-header">
      <h1>Task Manager</h1>
    </header>
    <main className="task-main">
      <Outlet />
    </main>
  </div>
);

export default TaskLayout;