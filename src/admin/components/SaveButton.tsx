import { Save } from 'lucide-react';

interface Props {
  onClick: () => void;
  loading?: boolean;
  label?: string;
}

export default function SaveButton({ onClick, loading, label = 'Save Changes' }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800
                 disabled:cursor-not-allowed text-white font-medium px-5 py-2.5 rounded-lg
                 transition-colors text-sm"
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <Save className="w-4 h-4" />
      )}
      {loading ? 'Saving...' : label}
    </button>
  );
}
