import { useReducer, useEffect, useState } from 'react';
import { Todo, Filter } from './types';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import FilterBar from './components/FilterBar';
import './App.css';

type Action =
  | { type: 'ADD'; todo: Todo }
  | { type: 'TOGGLE'; id: string }
  | { type: 'DELETE'; id: string }
  | { type: 'UPDATE'; id: string; text: string }
  | { type: 'CLEAR_COMPLETED' };

function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD':           return [action.todo, ...state];
    case 'TOGGLE':        return state.map(t => t.id === action.id ? { ...t, completed: !t.completed } : t);
    case 'DELETE':        return state.filter(t => t.id !== action.id);
    case 'UPDATE':        return state.map(t => t.id === action.id ? { ...t, text: action.text } : t);
    case 'CLEAR_COMPLETED': return state.filter(t => !t.completed);
    default:              return state;
  }
}

const STORAGE_KEY = 'todos-v1';

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(reducer, undefined, loadTodos);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">TODO</h1>
          <p className="subtitle">タスクを整理しよう</p>
        </header>

        <TodoInput
          onAdd={(text, priority) =>
            dispatch({
              type: 'ADD',
              todo: { id: crypto.randomUUID(), text, priority, completed: false, createdAt: Date.now() },
            })
          }
        />

        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={() => dispatch({ type: 'CLEAR_COMPLETED' })}
        />

        <ul className="todo-list">
          {filtered.length === 0 && (
            <li className="empty">
              {filter === 'completed'
                ? '完了したタスクはありません'
                : filter === 'active'
                ? 'アクティブなタスクはありません'
                : 'タスクを追加してみましょう！'}
            </li>
          )}
          {filtered.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => dispatch({ type: 'TOGGLE', id: todo.id })}
              onDelete={() => dispatch({ type: 'DELETE', id: todo.id })}
              onUpdate={text => dispatch({ type: 'UPDATE', id: todo.id, text })}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
