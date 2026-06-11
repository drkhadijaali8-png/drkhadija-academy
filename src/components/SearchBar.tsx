import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';

export default function SearchBar() {
  const { state, dispatch } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {isOpen ? (
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4 text-slate-400 absolute right-3 z-10" />
          <Input
            type="text"
            placeholder="ابحث في الدروس..."
            value={state.searchQuery}
            onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
            className="w-48 pr-9 text-sm"
            autoFocus
          />
          <button
            onClick={() => {
              setIsOpen(false);
              dispatch({ type: 'SET_SEARCH', payload: '' });
            }}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-500 dark:text-slate-400"
          aria-label="بحث"
        >
          <Search className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
