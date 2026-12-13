import type { Level } from '../types';

const LEVELS: { id: Level; label: string; description: string }[] = [
  { id: 'basic', label: 'Basic', description: 'N5 • Beginner' },
  { id: 'intermediate', label: 'Intermediate', description: 'N4 • Elementary' },
  { id: 'advanced', label: 'Advanced', description: 'N3+ • Pre-advanced' },
];

interface LevelSelectorProps {
  selected: Level;
  onChange: (level: Level) => void;
}

export function LevelSelector({ selected, onChange }: LevelSelectorProps) {
  return (
    <div className="flex gap-2">
      {LEVELS.map(lvl => (
        <button
          key={lvl.id}
          onClick={() => onChange(lvl.id)}
          className={`flex-1 py-2 px-3 rounded-xl text-center transition-colors ${
            selected === lvl.id
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          <div className="text-sm font-semibold">{lvl.label}</div>
          <div className={`text-xs ${selected === lvl.id ? 'text-indigo-200' : 'text-gray-400 dark:text-gray-500'}`}>
            {lvl.description}
          </div>
        </button>
      ))}
    </div>
  );
}
