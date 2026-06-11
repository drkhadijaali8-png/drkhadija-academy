import { useState, useEffect } from 'react';
import { Save, StickyNote, Trash2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { lessons } from '@/data/lessons';

export default function StudentNotes() {
  const { state, dispatch } = useApp();
  const [selectedLesson, setSelectedLesson] = useState(lessons[0]?.id || '');
  const [note, setNote] = useState('');

  useEffect(() => {
    setNote(state.studentNotes[selectedLesson] || '');
  }, [selectedLesson, state.studentNotes]);

  const handleSave = () => {
    dispatch({ type: 'SAVE_NOTE', payload: { lessonId: selectedLesson, note } });
  };

  const handleClear = () => {
    setNote('');
    dispatch({ type: 'SAVE_NOTE', payload: { lessonId: selectedLesson, note: '' } });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <StickyNote className="h-5 w-5 text-blue-500" />
        <h3 className="text-lg font-bold">ملاحظاتي</h3>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2 block">
          اختر الدرس
        </label>
        <select
          value={selectedLesson}
          onChange={(e) => setSelectedLesson(e.target.value)}
          className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm"
        >
          {lessons.map(lesson => (
            <option key={lesson.id} value={lesson.id}>{lesson.title}</option>
          ))}
        </select>
      </div>

      <Textarea
        placeholder="اكتب ملاحظاتك هنا..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="min-h-[200px] text-right resize-none"
      />

      <div className="flex gap-2">
        <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 gap-2">
          <Save className="h-4 w-4" />
          حفظ
        </Button>
        <Button onClick={handleClear} variant="outline" className="gap-2 text-red-500 hover:text-red-600">
          <Trash2 className="h-4 w-4" />
          مسح
        </Button>
      </div>

      {state.studentNotes[selectedLesson] && (
        <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
          <Save className="h-3 w-3" />
          تم الحفظ بنجاح
        </p>
      )}
    </div>
  );
}
