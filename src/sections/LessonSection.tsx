import { useEffect, useRef } from 'react';
import { CheckCircle, BookOpen, Lightbulb, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CodeBlock from '@/components/CodeBlock';
import QuizCard from '@/components/QuizCard';
import { useApp } from '@/context/AppContext';
import type { Lesson } from '@/types';
import gsap from 'gsap';

interface LessonSectionProps {
  lesson: Lesson;
}

export default function LessonSection({ lesson }: LessonSectionProps) {
  const { state, dispatch } = useApp();
  const contentRef = useRef<HTMLDivElement>(null);
  const isCompleted = state.lessonProgress[lesson.id];

  useEffect(() => {
    if (contentRef.current) {
      const elements = contentRef.current.querySelectorAll('.lesson-animate');
      gsap.fromTo(
        elements,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
        }
      );
    }
  }, [lesson.id]);

  const handleComplete = () => {
    dispatch({ type: 'COMPLETE_LESSON', payload: lesson.id });
  };

  return (
    <section id={lesson.id} className="py-8 px-4 md:px-8" ref={contentRef}>
      <div className="max-w-4xl mx-auto">
        {/* Lesson Header */}
        <div className="lesson-animate mb-8">
          <div className="flex items-center gap-3 mb-3">
            {isCompleted && (
              <span className="flex items-center gap-1 text-green-500 text-sm font-bold">
                <CheckCircle className="h-5 w-5" />
                مكتمل
              </span>
            )}
          </div>
          <h2 className="font-heading text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            {lesson.title}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">{lesson.description}</p>
          <div className="w-16 h-1 bg-blue-500 rounded-full mt-4" />
        </div>

        {/* Lesson Content */}
        {lesson.sections.map((section, idx) => (
          <div key={idx} className="lesson-animate lesson-section">
            {/* Section Heading */}
            <h3 className="font-heading text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-500" />
              {section.heading}
            </h3>

            {/* Content */}
            {section.content && (
              <div className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line mb-4">
                {section.content}
              </div>
            )}

            {/* Analogy */}
            {section.analogy && (
              <div className="my-4 p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg border-r-4 border-purple-400">
                <h4 className="font-bold text-purple-700 dark:text-purple-400 text-sm mb-2 flex items-center gap-1">
                  <Lightbulb className="h-4 w-4" />
                  تشبيه من الحياة اليومية
                </h4>
                <p className="text-purple-800 dark:text-purple-300 text-sm leading-relaxed">
                  {section.analogy}
                </p>
              </div>
            )}

            {/* Code Block */}
            {section.code && (
              <CodeBlock code={section.code} />
            )}

            {/* Dr. Tip */}
            {section.drTip && (
              <div className="dr-tip">
                <p>{section.drTip}</p>
              </div>
            )}

            {/* Common Mistake */}
            {section.commonMistake && (
              <div className="common-mistake">
                <p className="font-bold text-red-700 dark:text-red-400 mb-1">{section.commonMistake.mistake}</p>
                <p className="text-red-600 dark:text-red-300 text-sm mb-2">{section.commonMistake.correction}</p>
                {section.commonMistake.example && (
                  <pre className="bg-red-100 dark:bg-red-950/30 p-3 rounded text-xs font-code text-red-800 dark:text-red-300 text-left" dir="ltr">
                    {section.commonMistake.example}
                  </pre>
                )}
              </div>
            )}

            {/* Exam Question */}
            {section.examQuestion && (
              <div className="exam-question">
                <pre className="text-slate-700 dark:text-slate-300 whitespace-pre-line text-sm font-body leading-relaxed">
                  {section.examQuestion}
                </pre>
              </div>
            )}

            {/* Homework */}
            {section.homework && (
              <div className="my-4 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border-r-4 border-green-500">
                <h4 className="font-bold text-green-700 dark:text-green-400 text-sm mb-2 flex items-center gap-1">
                  <Home className="h-4 w-4" />
                  واجب منزلي
                </h4>
                <p className="text-green-800 dark:text-green-300 text-sm leading-relaxed">
                  {section.homework}
                </p>
              </div>
            )}
          </div>
        ))}

        {/* Quiz */}
        {lesson.quiz && lesson.quiz.length > 0 && (
          <div className="lesson-animate">
            <QuizCard questions={lesson.quiz} lessonId={lesson.id} />
          </div>
        )}

        {/* Mark Complete Button */}
        <div className="lesson-animate flex justify-center mt-8 mb-4">
          {isCompleted ? (
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold">
              <CheckCircle className="h-6 w-6" />
              أكملت هذا الدرس! أحسنت!
            </div>
          ) : (
            <Button
              onClick={handleComplete}
              size="lg"
              className="bg-green-600 hover:bg-green-700 gap-2"
            >
              <CheckCircle className="h-5 w-5" />
              أكملت هذا الدرس
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
