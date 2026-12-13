import type { Category } from '../types';

const CATEGORIES: { id: Category; label: string; glyph: string }[] = [
  { id: 'hiragana', label: 'Hiragana', glyph: 'あ' },
  { id: 'katakana', label: 'Katakana', glyph: 'ア' },
  { id: 'vocabulary', label: 'Vocabulary', glyph: '語' },
  { id: 'travel', label: 'Travel phrases', glyph: '旅' },
  { id: 'numbers', label: 'Numbers', glyph: '一' },
];

interface CategorySelectorProps {
  selected: Category[];
  onChange: (categories: Category[]) => void;
}

export function CategorySelector({ selected, onChange }: CategorySelectorProps) {
  const toggle = (id: Category) => {
    if (selected.includes(id)) {
      if (selected.length === 1) return; // keep at least one
      onChange(selected.filter(c => c !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map(cat => (
        <button
          key={cat.id}
          onClick={() => toggle(cat.id)}
          className={`choice-chip${selected.includes(cat.id) ? ' is-selected' : ''}`}
          aria-pressed={selected.includes(cat.id)}
        >
          <span className="font-extrabold text-[#2046d8] mr-1">{cat.glyph}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
