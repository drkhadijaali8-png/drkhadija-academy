import { GraduationCap, Users, BookOpen, Award, Heart, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const stats = [
  { icon: <GraduationCap className="h-6 w-6" />, value: '10+', label: 'سنوات خبرة' },
  { icon: <Users className="h-6 w-6" />, value: '5000+', label: 'طالب' },
  { icon: <BookOpen className="h-6 w-6" />, value: '13+', label: 'درس برمجة' },
  { icon: <Award className="h-6 w-6" />, value: '100%', label: 'تفانٍ في التدريس' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            من هي الدكتورة خديجة؟
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        {/* Profile Card */}
        <Card className="mb-10 overflow-hidden border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-28 h-28 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center border-4 border-blue-200 dark:border-blue-800">
                  <GraduationCap className="h-14 w-14 text-blue-600 dark:text-blue-400" />
                </div>
              </div>

              {/* Bio */}
              <div className="flex-1 text-center md:text-right">
                <h3 className="font-heading text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3">
                  د. خديجة علي جعفر
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">
                  أستاذة علوم الحاسوب
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  أهلاً بكم طلابنا الأعزاء! أنا الدكتورة خديجة علي جعفر، أستاذة علوم الحاسوب في إحدى الجامعات العراقية.
                  هدفي أن أجعل البرمجة سهلة وممتعة للجميع. سنأخذها خطوة بخطوة، بأسلوب بسيط وواضح.
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  لا تخافوا من البرمجة! هي مثل تعلم قيادة السيارة. بالبداية تبدو صعبة، بس مع الممارسة تصير سهلة جداً.
                  أنا هنا أساعدكم في كل خطوة. 💙
                </p>

                <div className="flex flex-wrap gap-3 mt-5 justify-center md:justify-start">
                  <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
                    <Heart className="h-3.5 w-3.5 text-red-400" />
                    شغوفة بالتعليم
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
                    <MessageCircle className="h-3.5 w-3.5 text-blue-400" />
                    أسلوب بسيط
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <Card key={idx} className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-5">
                <div className="text-blue-500 mb-2 flex justify-center">{stat.icon}</div>
                <div className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stat.value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Teaching Philosophy */}
        <div className="mt-10 bg-blue-50 dark:bg-blue-950/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800">
          <h3 className="font-heading text-xl font-bold text-blue-800 dark:text-blue-300 mb-4">
            فلسفتي في التدريس
          </h3>
          <ul className="space-y-3">
            {[
              'كل سطر كود نشرحه بالتفصيل - ما نترك شي مجهول',
              'أمثلة من الحياة اليومية - البرمجة مو بس theory',
              'نبدأ سهل وبعدين نصعب تدريجياً',
              'خطأ شائع + نصيحة = تعلم أفضل',
              'تشجيع مستمر - كل طالب يقدر ينجح!',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
