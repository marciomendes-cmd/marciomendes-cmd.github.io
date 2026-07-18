import { Plus, Trash2, GripVertical } from 'lucide-react';

interface Props {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}

export default function ListItemEditor({ label, items, onChange, placeholder = 'Add item...' }: Props) {
  function update(index: number, value: string) {
    const next = [...items];
    next[index] = value;
    onChange(next);
  }

  function remove(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  function add() {
    onChange([...items, '']);
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-gray-600 flex-shrink-0 cursor-grab" />
            <input
              type="text"
              value={item}
              onChange={e => update(i, e.target.value)}
              placeholder={placeholder}
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2
                         text-white placeholder-gray-500 focus:outline-none focus:border-blue-500
                         focus:ring-1 focus:ring-blue-500 transition-colors text-sm"
            />
            <button
              onClick={() => remove(i)}
              className="text-gray-500 hover:text-red-400 transition-colors p-1"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <button
          onClick={add}
          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm
                     transition-colors mt-1"
        >
          <Plus className="w-4 h-4" />
          Add item
        </button>
      </div>
    </div>
  );
}
