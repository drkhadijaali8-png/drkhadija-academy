import { Moon, Sun } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';

export default function DarkModeToggle() {
  const { state, dispatch } = useApp();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
      className="rounded-full transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"
      aria-label={state.isDarkMode ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن'}
      title={state.isDarkMode ? 'وضع فاتح' : 'وضع داكن'}
    >
      {state.isDarkMode ? (
        <Sun className="h-5 w-5 text-amber-400" />
      ) : (
        <Moon className="h-5 w-5 text-slate-600" />
      )}
    </Button>
  );
}
