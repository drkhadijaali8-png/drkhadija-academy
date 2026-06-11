import { StickyNote, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import StudentNotes from '@/components/StudentNotes';
import Certificate from '@/components/Certificate';
import { useApp } from '@/context/AppContext';

export default function NotesSection() {
  const { state } = useApp();
  const hasNotes = Object.keys(state.studentNotes).some(k => state.studentNotes[k]?.trim());

  return (
    <section id="notes" className="py-8 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-heading text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            ملاحظاتي وشهادتي
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            خذ ملاحظاتك واحفظ تقدمك
          </p>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Certificate */}
        <div className="mb-10">
          <Certificate />
        </div>

        {/* Notes */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Notes Editor */}
          <div className="md:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <StudentNotes />
              </CardContent>
            </Card>
          </div>

          {/* Saved Notes Preview */}
          <div>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-heading text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-500" />
                  ملاحظات محفوظة
                </h3>

                {hasNotes ? (
                  <div className="space-y-3">
                    {Object.entries(state.studentNotes)
                      .filter(([, note]) => note?.trim())
                      .map(([lessonId, note]) => (
                          <div
                            key={lessonId}
                            className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <StickyNote className="h-3.5 w-3.5 text-blue-400" />
                              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                                {lessonId}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3">
                              {note}
                            </p>
                          </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-400 text-center py-4">
                    لا توجد ملاحظات محفوظة بعد
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
