import { useState } from 'react';
import { Award, CheckCircle, XCircle, RefreshCw, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { lessons } from '@/data/lessons';

const LETTERS = ['أ', 'ب', 'ج', 'د'];

interface ExamQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

const allQuestions: ExamQuestion[] = lessons.flatMap(lesson =>
  lesson.quiz.map(q => ({
    ...q,
    category: lesson.title,
  }))
);

export default function ExamsSection() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedAnswers, setCheckedAnswers] = useState<Record<string, boolean>>({});
  const [showResults, setShowResults] = useState(false);

  const handleCheckAll = () => {
    const newChecked: Record<string, boolean> = {};
    allQuestions.forEach(q => {
      if (selectedAnswers[q.id] !== undefined) {
        newChecked[q.id] = true;
      }
    });
    setCheckedAnswers(newChecked);
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCheckedAnswers({});
    setShowResults(false);
  };

  const correctCount = allQuestions.filter(q =>
    checkedAnswers[q.id] && selectedAnswers[q.id] === q.correctAnswer
  ).length;

  const totalAnswered = Object.keys(checkedAnswers).length;
  const percentage = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  return (
    <section id="exams" className="py-8 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-heading text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            اختبر معلوماتك
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            امتحان شامل يشمل جميع دروس الدورة
          </p>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Results Summary */}
        {showResults && (
          <Card className="mb-8 border-0 shadow-lg">
            <CardContent className="p-6 text-center">
              <Award className={`h-12 w-12 mx-auto mb-3 ${percentage >= 70 ? 'text-green-500' : percentage >= 50 ? 'text-amber-500' : 'text-red-500'}`} />
              <h3 className="text-xl font-bold mb-2">
                {percentage >= 70 ? 'ممتاز!' : percentage >= 50 ? 'جيد!' : 'يحتاج مراجعة'}
              </h3>
              <div className="flex items-center justify-center gap-4 mb-3">
                <span className="text-green-600 font-bold">{correctCount} صح</span>
                <span className="text-slate-300">|</span>
                <span className="text-red-500 font-bold">{totalAnswered - correctCount} خطأ</span>
                <span className="text-slate-300">|</span>
                <span className="text-slate-500">{allQuestions.length - totalAnswered} بدون إجابة</span>
              </div>
              <Progress value={percentage} className="h-3 mb-2" />
              <p className="text-sm text-slate-500">{percentage}%</p>
            </CardContent>
          </Card>
        )}

        {/* Questions */}
        <div className="space-y-6">
          {allQuestions.map((q, idx) => {
            const isChecked = checkedAnswers[q.id];
            const isCorrect = selectedAnswers[q.id] === q.correctAnswer;

            return (
              <Card
                key={q.id}
                className={`border-2 transition-all ${
                  isChecked
                    ? isCorrect
                      ? 'border-green-400 bg-green-50/50 dark:bg-green-950/10'
                      : 'border-red-400 bg-red-50/50 dark:bg-red-950/10'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="text-xs text-slate-400 mb-1 block">{q.category}</span>
                      <p className="font-medium text-slate-800 dark:text-slate-100">
                        {q.question}
                      </p>
                    </div>
                  </div>

                  <RadioGroup
                    value={selectedAnswers[q.id]?.toString()}
                    onValueChange={(val) => {
                      if (!isChecked) {
                        setSelectedAnswers(prev => ({ ...prev, [q.id]: parseInt(val) }));
                      }
                    }}
                    className="space-y-2"
                  >
                    {q.options.map((option, optIdx) => (
                      <div
                        key={optIdx}
                        className={`flex items-center gap-3 p-3 rounded-lg border ${
                          isChecked
                            ? optIdx === q.correctAnswer
                              ? 'border-green-400 bg-green-100/50 dark:bg-green-900/20'
                              : selectedAnswers[q.id] === optIdx
                                ? 'border-red-400 bg-red-100/50 dark:bg-red-900/20'
                                : 'border-slate-100 dark:border-slate-800 opacity-50'
                            : 'border-slate-200 dark:border-slate-700 hover:border-blue-300'
                        }`}
                      >
                        <RadioGroupItem
                          value={optIdx.toString()}
                          id={`exam-${q.id}-${optIdx}`}
                          disabled={isChecked}
                        />
                        <Label
                          htmlFor={`exam-${q.id}-${optIdx}`}
                          className="flex-1 cursor-pointer text-slate-700 dark:text-slate-300"
                        >
                          <span className="text-blue-600 font-bold ml-2">{LETTERS[optIdx]}.</span>
                          {option}
                        </Label>
                        {isChecked && optIdx === q.correctAnswer && (
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        )}
                        {isChecked && selectedAnswers[q.id] === optIdx && optIdx !== q.correctAnswer && (
                          <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                        )}
                      </div>
                    ))}
                  </RadioGroup>

                  {isChecked && (
                    <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <p className="text-blue-800 dark:text-blue-200 text-sm flex items-start gap-2">
                        <Lightbulb className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          {!showResults ? (
            <Button
              onClick={handleCheckAll}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 gap-2"
            >
              <Award className="h-5 w-5" />
              تحقق من الإجابات
            </Button>
          ) : (
            <Button
              onClick={handleReset}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              <RefreshCw className="h-5 w-5" />
              إعادة الاختبار
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
