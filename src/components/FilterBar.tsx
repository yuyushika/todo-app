import { Filter } from '../types';

interface Props {
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const LABELS: Record<Filter, string> = { all: 'すべて', active: '未完了', completed: '完了' };

export default function FilterBar({ filter, onFilterChange, activeCount, completedCount, onClearCompleted }: Props) {
  return (
    <div className="filter-bar">
      <span className="count">{activeCount}件のタスク</span>
      <div className="filter-buttons">
        {(['all', 'active', 'completed'] as Filter[]).map(f => (
          <button
            key={f}
            className={`filter-btn${filter === f ? ' active' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {LABELS[f]}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="clear-btn" onClick={onClearCompleted}>
          完了を削除
        </button>
      )}
    </div>
  );
}
