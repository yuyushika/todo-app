import { useState } from 'react';
import { Priority } from '../types';

interface Props {
  onAdd: (text: string, priority: Priority) => void;
}

const PRIORITY_LABELS: Record<Priority, string> = { low: '低', medium: '中', high: '高' };

export default function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText('');
  };

  return (
    <form className="input-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="新しいタスクを入力..."
        autoFocus
      />
      <div className="input-controls">
        <div className="priority-buttons">
          {(['low', 'medium', 'high'] as Priority[]).map(p => (
            <button
              key={p}
              type="button"
              className={`priority-btn priority-${p}${priority === p ? ' active' : ''}`}
              onClick={() => setPriority(p)}
            >
              {PRIORITY_LABELS[p]}
            </button>
          ))}
        </div>
        <button type="submit" className="add-btn" disabled={!text.trim()}>
          追加
        </button>
      </div>
    </form>
  );
}
