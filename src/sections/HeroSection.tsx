import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Code, BookOpen, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  onStart: () => void;
}

export default function HeroSection({ onStart }: HeroSectionProps) {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'cout << "Welcome to C++ with Dr. Khadija";\nreturn 0;';
  const indexRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayedText('');

    intervalRef.current = setInterval(() => {
      if (indexRef.current < fullText.length) {
        setDisplayedText(fullText.substring(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        clearInterval(intervalRef.current);
      }
    }, 80);

    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section id="hero" className="min-h-[100dvh] flex flex-col items-center justify-center bg-slate-900 text-white relative overflow-hidden px-4">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Floating code symbols */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="absolute top-20 left-[10%] text-green-500/20 font-code text-4xl animate-float">{'{}'}</span>
        <span className="absolute top-40 right-[15%] text-blue-500/20 font-code text-3xl animate-float" style={{ animationDelay: '1s' }}>{'< >'}</span>
        <span className="absolute bottom-32 left-[20%] text-purple-500/20 font-code text-5xl animate-float" style={{ animationDelay: '2s' }}>{'[]'}</span>
        <span className="absolute bottom-20 right-[10%] text-yellow-500/20 font-code text-3xl animate-float" style={{ animationDelay: '0.5s' }}>{'( )'}</span>
      </div>

      {/* Badge */}
      <div className="relative z-10 mb-6">
        <span className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-sm border border-blue-500/30">
          <Code className="h-4 w-4" />
          دورة برمجة / Programming Course
        </span>
      </div>

      {/* Terminal */}
      <div className="relative z-10 w-full max-w-2xl">
        <div className="bg-slate-800 rounded-xl shadow-2xl border border-slate-700 overflow-hidden">
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-slate-750 border-b border-slate-700">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-slate-400 mx-auto font-code">main.cpp</span>
          </div>

          {/* Terminal body */}
          <div className="p-6 font-code text-sm sm:text-base leading-7 text-left" dir="ltr">
            <div className="text-slate-400">
              <span className="text-green-400">root@cpp-course</span>
              <span className="text-slate-500">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-slate-500">$</span>
              <span className="text-green-400 ml-2">./start_learning</span>
            </div>
            <div className="mt-2 text-slate-300 whitespace-pre-wrap">
              {displayedText}
              <span className="inline-block w-2.5 h-5 bg-green-400 ml-0.5 animate-pulse align-text-bottom" />
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="relative z-10 text-center mt-8">
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
          تعلّم <span className="text-blue-400">C++</span> من الصفر
        </h1>
        <p className="text-slate-400 text-lg mb-2">
          مع الدكتورة <span className="text-amber-400 font-bold">خديجة علي جعفر</span>
        </p>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          دورة شاملة للمبتدئين - من أول برنامج حتى البرمجة الكائنية
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="relative z-10 flex flex-wrap gap-3 mt-8 justify-center">
        <Button
          onClick={onStart}
          size="lg"
          className="bg-blue-600 hover:bg-blue-700 gap-2 text-base px-6"
        >
          <BookOpen className="h-5 w-5" />
          ابدأ التعلم
        </Button>
        <Button
          onClick={onStart}
          variant="outline"
          size="lg"
          className="border-slate-600 text-slate-300 hover:bg-slate-800 gap-2 text-base px-6"
        >
          <GraduationCap className="h-5 w-5" />
          تعرف على الدكتورة
        </Button>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-slate-500" />
      </div>
    </section>
  );
}
