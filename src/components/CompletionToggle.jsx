import { Check, Circle } from 'lucide-react';

export default function CompletionToggle({ id, isCompleted, markComplete, markIncomplete, label }) {
  const done = isCompleted(id);

  return (
    <div className="flex items-center gap-2">
      {done ? (
        <button
          onClick={() => markIncomplete(id)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-100 text-green-700 text-sm font-medium hover:bg-green-200 transition-colors"
        >
          <Check size={16} />
          {label || 'Completed'}
        </button>
      ) : (
        <button
          onClick={() => markComplete(id)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-sm font-medium hover:bg-indigo-100 hover:text-indigo-700 transition-colors"
        >
          <Circle size={16} />
          {label || 'Mark Complete'}
        </button>
      )}
    </div>
  );
}
