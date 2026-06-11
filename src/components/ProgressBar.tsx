import { useApp } from '@/context/AppContext';
import { lessons } from '@/data/lessons';
import { Progress } from '@/components/ui/progress';

export default function ProgressBar() {
  const { state } = useApp();
  const total = lessons.length;
  const completed = Object.values(state.lessonProgress).filter(Boolean).length;
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 px-4 py-1.5">
      <div className="flex items-center gap-3 max-w-screen-xl mx-auto">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-300 whitespace-nowrap">
          التقدم: {completed}/{total}
        </span>
        <Progress value={percentage} className="flex-1 h-2" />
        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
          {percentage}%
        </span>
        {state.isLoggedIn && state.studentName && (
          <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap border-r border-slate-300 dark:border-slate-600 pr-3 mr-1">
            {state.studentName}
          </span>
        )}
      </div>
    </div>
  );
}
