import { useState } from 'react';
import { CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import type { QuizQuestion } from '@/types';
import { useApp } from '@/context/AppContext';

interface QuizCardProps {
  questions: QuizQuestion[];
  lessonId: string;
}

const LETTERS = ['أ', 'ب', 'ج', 'د'];

export default function QuizCard({ questions, lessonId }: QuizCardProps) {
  const { dispatch } = useApp();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const handleCheck = (question: QuizQuestion) => {
    const selected = selectedAnswers[question.id];
    if (selected === undefined) return;

    const isCorrect = selected === question.correctAnswer;

    setCheckedQuestions(prev => ({ ...prev, [question.id]: true }));
    setShowExplanation(prev => ({ ...prev, [question.id]: true }));

    dispatch({
      type: 'SAVE_QUIZ_RESULT',
      payload: { lessonId, questionId: question.id, selected, correct: isCorrect },
    });
  };

  const isAnswered = (qId: string) => checkedQuestions[qId];
  const isCorrect = (q: QuizQuestion) => selectedAnswers[q.id] === q.correctAnswer;

  return (
    <div className="space-y-6 my-8">
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-amber-500" />
        اختبر فهمك
      </h3>

      {questions.map((q, idx) => (
        <div
          key={q.id}
          className={`rounded-xl border-2 p-5 transition-all ${
            isAnswered(q.id)
              ? isCorrect(q)
                ? 'border-green-400 bg-green-50 dark:bg-green-950/20'
                : 'border-red-400 bg-red-50 dark:bg-red-950/20'
              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
          }`}
        >
          <div className="flex items-start gap-3 mb-4">
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0">
              {idx + 1}
            </span>
            <p className="font-medium text-slate-800 dark:text-slate-100 text-base leading-relaxed">
              {q.question}
            </p>
          </div>

          <RadioGroup
            value={selectedAnswers[q.id]?.toString()}
            onValueChange={(val) => {
              if (!isAnswered(q.id)) {
                setSelectedAnswers(prev => ({ ...prev, [q.id]: parseInt(val) }));
              }
            }}
            className="space-y-2 mb-4"
          >
            {q.options.map((option, optIdx) => (
              <div
                key={optIdx}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                  isAnswered(q.id)
                    ? optIdx === q.correctAnswer
                      ? 'border-green-400 bg-green-100/50 dark:bg-green-900/30'
                      : selectedAnswers[q.id] === optIdx
                        ? 'border-red-400 bg-red-100/50 dark:bg-red-900/30'
                        : 'border-slate-200 dark:border-slate-700 opacity-50'
                    : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600'
                }`}
              >
                <RadioGroupItem
                  value={optIdx.toString()}
                  id={`${q.id}-${optIdx}`}
                  disabled={isAnswered(q.id)}
                  className="border-slate-400"
                />
                <Label
                  htmlFor={`${q.id}-${optIdx}`}
                  className="flex-1 cursor-pointer text-slate-700 dark:text-slate-200 font-medium"
                >
                  <span className="text-blue-600 dark:text-blue-400 font-bold ml-2">{LETTERS[optIdx]}.</span>
                  {option}
                </Label>
                {isAnswered(q.id) && optIdx === q.correctAnswer && (
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                )}
                {isAnswered(q.id) && selectedAnswers[q.id] === optIdx && optIdx !== q.correctAnswer && (
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                )}
              </div>
            ))}
          </RadioGroup>

          <div className="flex gap-2">
            {!isAnswered(q.id) && (
              <Button
                onClick={() => handleCheck(q)}
                disabled={selectedAnswers[q.id] === undefined}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                تحقق من الإجابة
              </Button>
            )}

            {isAnswered(q.id) && (
              <div className="flex items-center gap-2">
                {isCorrect(q) ? (
                  <span className="text-green-700 dark:text-green-400 font-bold flex items-center gap-1">
                    <CheckCircle className="h-5 w-5" />
                    أحسنت! إجابة صحيحة.
                  </span>
                ) : (
                  <span className="text-red-700 dark:text-red-400 font-bold flex items-center gap-1">
                    <XCircle className="h-5 w-5" />
                    حاول مرة أخرى!
                  </span>
                )}
              </div>
            )}
          </div>

          {showExplanation[q.id] && (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-blue-800 dark:text-blue-200 text-sm leading-relaxed">
                <Lightbulb className="h-4 w-4 inline ml-1" />
                <strong>التوضيح:</strong> {q.explanation}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
