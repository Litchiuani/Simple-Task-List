// Simple to-do list app: vanilla JS, no framework, persisted to localStorage.

const STORAGE_KEY = 'todo-list:tasks';

/** @typedef {{ id: string, text: string, done: boolean, createdAt: number }} Task */

/** @returns {Task[]} */
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t) => t && typeof t.id === 'string' && typeof t.text === 'string',
    );
  } catch {
    return [];
  }
}

/** @param {Task[]} tasks */
function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/** @type {Task[]} */
let tasks = loadTasks();
/** @type {'all' | 'active' | 'completed'} */
let currentFilter = 'all';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const countLabel = document.getElementById('todo-count');
const clearBtn = document.getElementById('clear-completed');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

const CHECK_ICON =
  '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const TRASH_ICON =
  '<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.5H13.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M5.5 4.5V3C5.5 2.44772 5.94772 2 6.5 2H9.5C10.0523 2 10.5 2.44772 10.5 3V4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 4.5L5 13C5.05 13.55 5.5 14 6 14H10C10.5 14 10.95 13.55 11 13L11.5 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function filteredTasks() {
  if (currentFilter === 'active') return tasks.filter((t) => !t.done);
  if (currentFilter === 'completed') return tasks.filter((t) => t.done);
  return tasks;
}

function render() {
  const visible = filteredTasks();
  list.innerHTML = '';

  for (const task of visible) {
    const li = document.createElement('li');
    li.className = `todo-item${task.done ? ' is-done' : ''}`;
    li.dataset.id = task.id;

    const check = document.createElement('button');
    check.type = 'button';
    check.className = 'todo-check';
    check.setAttribute(
      'aria-label',
      task.done ? 'Marquer comme à faire' : 'Marquer comme terminée',
    );
    check.innerHTML = CHECK_ICON;
    check.addEventListener('click', () => toggleTask(task.id));

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = task.text;

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'todo-delete';
    del.setAttribute('aria-label', 'Supprimer la tâche');
    del.innerHTML = TRASH_ICON;
    del.addEventListener('click', () => removeTask(task.id));

    li.append(check, text, del);
    list.appendChild(li);
  }

  emptyState.hidden = tasks.length > 0;
  if (tasks.length === 0) {
    emptyState.textContent = "Rien ici pour l'instant. Ajoutez votre première tâche ✎";
  } else if (visible.length === 0) {
    emptyState.hidden = false;
    emptyState.textContent =
      currentFilter === 'completed'
        ? 'Aucune tâche terminée.'
        : 'Aucune tâche à faire — bravo !';
  }

  const remaining = tasks.filter((t) => !t.done).length;
  countLabel.textContent = `${remaining} tâche${remaining === 1 ? '' : 's'}`;

  const hasCompleted = tasks.some((t) => t.done);
  clearBtn.hidden = !hasCompleted;

  for (const btn of filterButtons) {
    const isActive = btn.dataset.filter === currentFilter;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  }
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  tasks.unshift({ id: createId(), text: trimmed, done: false, createdAt: Date.now() });
  saveTasks(tasks);
  render();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  saveTasks(tasks);
  render();
}

function removeTask(id) {
  const li = list.querySelector(`[data-id="${id}"]`);
  if (li) {
    li.classList.add('is-leaving');
    setTimeout(() => {
      tasks = tasks.filter((t) => t.id !== id);
      saveTasks(tasks);
      render();
    }, 160);
  } else {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks(tasks);
    render();
  }
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.done);
  saveTasks(tasks);
  render();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask(input.value);
  input.value = '';
  input.focus();
});

clearBtn.addEventListener('click', clearCompleted);

for (const btn of filterButtons) {
  btn.addEventListener('click', () => {
    currentFilter = /** @type {'all' | 'active' | 'completed'} */ (btn.dataset.filter);
    render();
  });
}

render();
