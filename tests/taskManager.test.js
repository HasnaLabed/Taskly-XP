
import { describe, it, expect } from 'vitest';
import { addTask, deleteTask, toggleTask, editTask } from '../taskManager.js';
describe('Taskly - Task Management', () => {

  it('should add a new task with the correct properties', () => {
    const tasks = [];
    const result = addTask(tasks, 'Study XP', 'High');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Study XP');
    expect(result[0].priority).toBe('High');
    expect(result[0].completed).toBe(false);
  });

  it('should not add an empty task', () => {
    const tasks = [];
    const result = addTask(tasks, '   ');

    expect(result).toHaveLength(0);
  });

  it('should delete a task by its id', () => {
    const tasks = [
      { id: '1', name: 'Study XP' },
      { id: '2', name: 'Study Java' }
    ];

    const result = deleteTask(tasks, '1');

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('should mark a task as completed', () => {
    const tasks = [
      { id: '1', name: 'Study XP', completed: false }
    ];

    const result = toggleTask(tasks, '1', true);

    expect(result[0].completed).toBe(true);
  });
  it('should edit a task name and priority', () => {
  const tasks = [
    { id: '1', name: 'Study XP', priority: 'Low', completed: false }
  ];

  const result = editTask(tasks, '1', 'Study Java', 'High');

  expect(result[0].name).toBe('Study Java');
  expect(result[0].priority).toBe('High');
});

});
