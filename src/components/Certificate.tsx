import { Award, Download, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';

export default function Certificate() {
  const { state } = useApp();
  const completedLessons = Object.values(state.lessonProgress).filter(Boolean).length;
  const totalLessons = 13; // Number of lesson items
  const isComplete = completedLessons >= totalLessons;

  const handleDownload = () => {
    const name = state.studentName || 'طالب C++';
    const date = new Date().toLocaleDateString('ar-IQ');
    const certText = `
=============================================
     شهادة إتمام دورة C++
=============================================

تُمنح هذه الشهادة إلى:

${name}

لإتمامه/ها دورة تعلم لغة C++
مع الدكتورة خديجة علي جعفر

التاريخ: ${date}

الدروس المنجزة: ${completedLessons}/${totalLessons}

=============================================
    مع أطيب التمنيات بالتوفيق!
=============================================
`;

    const blob = new Blob([certText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `شهادة-C++-${name}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isComplete) {
    return (
      <div className="text-center py-8 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-600">
        <Award className="h-12 w-12 text-slate-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-2">
          أكمل جميع الدروس للحصول على الشهادة
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          أنجزت {completedLessons} من {totalLessons} درس. واصل التقدم!
        </p>
      </div>
    );
  }

  return (
    <div className="text-center py-8 bg-amber-50 dark:bg-amber-950/20 rounded-xl border-2 border-amber-300 dark:border-amber-700">
      <GraduationCap className="h-16 w-16 text-amber-500 mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-2 font-heading">
        مبارك! أكملت الدورة
      </h3>
      <p className="text-amber-700 dark:text-amber-400 mb-6">
        {state.studentName || 'طالبنا العزيز'}، لقد أكملت جميع دروس C++ بنجاح!
      </p>
      <Button onClick={handleDownload} className="bg-amber-500 hover:bg-amber-600 gap-2">
        <Download className="h-4 w-4" />
        تحميل الشهادة
      </Button>
    </div>
  );
}
