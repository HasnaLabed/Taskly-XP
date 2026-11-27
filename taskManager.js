export function addTask(tasks, name, priority = 'Medium') {
  const cleanName = name.trim();

  if (!cleanName) return tasks;

  const newTask = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: cleanName,
    priority,
    completed: false,
    createdAt: new Date().toISOString()
  };

  return [newTask, ...tasks];
}
export function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}
export function toggleTask(tasks, id, completed) {
  return tasks.map(task =>
    task.id === id ? { ...task, completed } : task
  );
}
export function editTask(tasks, id, newName, newPriority) {
  const cleanName = newName.trim();

  if (!cleanName) return tasks;

  return tasks.map(task =>
    task.id === id
      ? { ...task, name: cleanName, priority: newPriority }
      : task
  );
}