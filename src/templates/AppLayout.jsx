import React from 'react'
import { Outlet } from 'react-router-dom'
import { ThemeToggle } from '../components'

const AppLayout = () => (
  <div className="app-layout">
    <header className="header-content-main">
      <h1>Task Manager</h1>
      <ThemeToggle />
    </header>
    <main className="app-main">
      <Outlet />
    </main>
  </div>
)

export default AppLayout