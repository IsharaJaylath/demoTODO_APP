import { describe, it, expect, vi } from 'vitest'
import { tasksApi } from '../tasks/tasksApi'

describe('tasksApi', () => {
  it('provides getTasks query', () => {
    expect(tasksApi.endpoints.getTasks).toBeDefined()
  })

  it('provides addTask mutation', () => {
    expect(tasksApi.endpoints.addTask).toBeDefined()
  })
})