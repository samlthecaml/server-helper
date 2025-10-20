import { describe, it, expect, afterEach } from 'vitest'
import { getTimeAgo, getUrgencyClass, saveToLocalStorage, sortTasksByUrgency } from '../utils'
describe('getTimeAgo', () => {
  it('should return "Just now" for timestamps less than 1 minute old', () => {
    const now = Date.now()
    const result = getTimeAgo(now)
    expect(result).toBe('Just now')
  })

  it('should return "1 min ago" for timestamps exactly 1 minute old', () => {
    const oneMinuteAgo = Date.now() - 60000
    const result = getTimeAgo(oneMinuteAgo)
    expect(result).toBe('1 min ago')
  })

  it('should return "5 mins ago" for timestamps 5 minutes old', () => {
    const fiveMinutesAgo = Date.now() - 300000
    const result = getTimeAgo(fiveMinutesAgo)
    expect(result).toBe('5 mins ago')
  })
})

describe('getUrgencyClass', () => {
  it('should return "task-item-normal" for tasks less than 5 minutes old', () => {
    const twoMinutesAgo = Date.now() - (2 * 60000)
    const result = getUrgencyClass(twoMinutesAgo)
    expect(result).toBe('task-item-normal')
  })

  it('should return "task-item-warning" at exactly 5 minutes', () => {
    const fiveMinutesAgo = Date.now() - (5 * 60000)
    const result = getUrgencyClass(fiveMinutesAgo)
    expect(result).toBe('task-item-warning')
  })

  it('should return "task-item-warning" for 7 minute old task', () => {
    const sevenMinutesAgo = Date.now() - (7 * 60000)
    const result = getUrgencyClass(sevenMinutesAgo)
    expect(result).toBe('task-item-warning')
  })

  it('should return "task-item-urgent" at exactly 10 minutes', () => {
    const tenMinutesAgo = Date.now() - (10 * 60000)
    const result = getUrgencyClass(tenMinutesAgo)
    expect(result).toBe('task-item-urgent')
  })

  it('should return "task-item-urgent" for 15 minute old task', () => {
    const fifteenMinutesAgo = Date.now() - (15 * 60000)
    const result = getUrgencyClass(fifteenMinutesAgo)
    expect(result).toBe('task-item-urgent')
  })
})

describe('saveToLocalStorage', () => {
  it('should save tasks to localStorage as JSON string', () => {
    const testTasks = [
      { id: 1, table: 5, item: 'Guac', timestamp: Date.now() },
      { id: 2, table: 7, item: 'Ranch', timestamp: Date.now() }
    ]

    saveToLocalStorage(testTasks)

    const saved = localStorage.getItem('serverHelperTasks')
    const parsed = JSON.parse(saved)
    
    expect(parsed).toEqual(testTasks)
    expect(parsed).toHaveLength(2)
    expect(parsed[0].item).toBe('Guac')
  })

  it('should handle empty task arrays', () => {
    const testTasks = []

    saveToLocalStorage(testTasks)

    const saved = localStorage.getItem('serverHelperTasks')
    const parsed = JSON.parse(saved)

    expect(parsed).toEqual(testTasks)
    expect(parsed).toHaveLength(0)
  })

  afterEach(() => {
    localStorage.clear()
  })
})

describe('sortTasksByUrgency', () => {
  it('should sort tasks with urgent first, warning second, normal last', () => {

    const now = Date.now()
    const tasks = [
      { id: 1, table: 5, item: 'Normal Task', timestamp: now - (2 * 60000) },      // 2 mins - normal
      { id: 2, table: 7, item: 'Urgent Task', timestamp: now - (15 * 60000) },     // 15 mins - urgent
      { id: 3, table: 12, item: 'Warning Task', timestamp: now - (7 * 60000) },    // 7 mins - warning
    ]
    const sorted = sortTasksByUrgency(tasks)

    expect(sorted[0].id).toBe(2)  
    expect(sorted[1].id).toBe(3)  // Warning second 
    expect(sorted[2].id).toBe(1)  // Normal last 
    expect(sorted).toHaveLength(3)
    expect(tasks[0].id).toBe(1)   // Original unchanged
  })

  it('should not mutate the original array', () => {
    const tasks = [
      { id: 1, table: 5, item: 'Task A', timestamp: Date.now() - (2 * 60000) },
      { id: 2, table: 7, item: 'Task B', timestamp: Date.now() - (15 * 60000) },
    ]


    const sorted = sortTasksByUrgency(tasks)

    expect(tasks[0].id).toBe(1)
    expect(tasks[1].id).toBe(2)

  })
})