export interface DrTip {
  lessonId: string;
  tip: string;
}

export const drTips: DrTip[] = [
  {
    lessonId: 'cpp-basics',
    tip: 'لا تستعجلوا في تعلم البرمجة. كل خبير كان مبتدئ يوماً ما. خذوا وقتكم وفهموا كل خطوة قبل ما تنتقلوا للي بعدها.',
  },
  {
    lessonId: 'variables',
    tip: 'اختاروا أسماء واضحة للمتغيرات. بدل ما تكتب x، اكتبوا studentAge. الكود يصير أوضح وأجمل!',
  },
  {
    lessonId: 'data-types',
    tip: 'في الامتحان الوزاري، اسئلة حجم sizeof() أنواع البيانات تأتي دائماً. احفظوا: sizeof(int) = 4, sizeof(char) = 1, sizeof(double) = 8, sizeof(float) = 4',
  },
  {
    lessonId: 'input-output',
    tip: 'دائماً اكتب رسالة واضحة قبل cin. لا تترك المستخدم يخمن ماذا يجب أن يدخل!',
  },
  {
    lessonId: 'if-else',
    tip: 'تأكدوا من الفرق بين = (assignment) و == (comparison). هذا أشيع خطأ في امتحانات C++!',
  },
  {
    lessonId: 'switch',
    tip: 'لا تنسوا break بعد كل case! بدونه، البرنامج ينفذ كل الـ cases اللي بعدها.',
  },
  {
    lessonId: 'loops',
    tip: 'تأكدوا أن شرط الحلقة يتغير داخلها. وإلا البرنامج يعلق في Infinite Loop!',
  },
  {
    lessonId: 'arrays-1d',
    tip: 'احفظوا هذه القاعدة الذهبية: أول عنصر = index 0، آخر عنصر = index (size-1). هذه أشهر خطأ في الامتحانات!',
  },
  {
    lessonId: 'arrays-2d',
    tip: 'في مصفوفة 2D، arr[i][j] تعني: الصف i والعمود j. تخيلوا الصفوف كصفوف في القاعة!',
  },
  {
    lessonId: 'main-diagonal',
    tip: 'حفظوا القاعدتين: القطر الرئيسي: i == j، القطر الثانوي: i + j == n - 1. هذين دائماً يجيون في الامتحان!',
  },
  {
    lessonId: 'secondary-diagonal',
    tip: 'القطر الثانوي دائماً ينحسب بـ i + j == n - 1. اكتبوها على دفتركم!',
  },
  {
    lessonId: 'functions',
    tip: 'Pass by Reference (بـ &) يعدل المتغير الأصلي. هذا موضوع مهم في الامتحان!',
  },
  {
    lessonId: 'oop-basics',
    tip: 'private = الخزنة 🔒 (ما أحد يوصل مباشرة). public = الباب الرئيسي 🚪 (الكل يقدر يدخل).',
  },
  {
    lessonId: 'constructors',
    tip: 'الـ Default Constructor (بدون بارامترات) مهم! إذا عرفت أي Constructor، C++ يمحي الافتراضي. اكتبه صراحة إذا تحتاجه.',
  },
  {
    lessonId: 'mini-projects',
    tip: 'المشاريع الصغيرة هي أفضل طريقة للتعلم. جربوا بنفسكم - لا تكتفوا بالقراءة فقط!',
  },
];
