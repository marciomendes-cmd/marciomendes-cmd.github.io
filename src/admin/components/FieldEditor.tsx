interface Props {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  hint?: string;
}

export default function FieldEditor({ label, value, onChange, multiline, rows = 3, placeholder, hint }: Props) {
  const base = `w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5
                text-white placeholder-gray-500 focus:outline-none focus:border-blue-500
                focus:ring-1 focus:ring-blue-500 transition-colors text-sm`;

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className={`${base} resize-y`}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={base}
        />
      )}
      {hint && <p className="text-gray-500 text-xs mt-1">{hint}</p>}
    </div>
  );
}
