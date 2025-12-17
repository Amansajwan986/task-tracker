import React from 'react';
import { Plus } from 'lucide-react';

interface FilterBarProps {
  filter: string;
  onFilterChange: (filter: string) => void;
  onAddTask: () => void;
}

export function FilterBar({ filter, onFilterChange, onAddTask }: FilterBarProps) {
  const filters = ['all', 'To-Do', 'In Progress', 'Done'];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
      <div className="flex items-center space-x-2 flex-wrap">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === f
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {f === 'all' ? 'All Tasks' : f}
          </button>
        ))}
      </div>
      <button
        onClick={onAddTask}
        className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg"
      >
        <Plus className="w-5 h-5" />
        <span className="font-semibold">Add Task</span>
      </button>
    </div>
  );
}