import type { Lesson } from '@/types';

export const lessons: Lesson[] = [
  {
    id: 'cpp-basics',
    title: 'أساسيات C++',
    icon: 'Terminal',
    description: 'أول خطوة في عالم البرمجة - نتعلم كيف نكتب أول برنامج',
    isCompleted: false,
    sections: [
      {
        heading: 'ما هي لغة C++؟',
        content: 'C++ هي لغة برمجة قوية وسريعة، اخترعها العالم بجارن ستروستروب سنة 1985. تتخيلون؟ هي أقدم من أغلبكم! 😊 تستخدم C++ في بناء أنظمة التشغيل، الألعاب، البرامج الكبيرة، وحتى السيارات الحديثة.',
        analogy: 'تخيلوا C++ مثل أدوات النجار المحترف. هي أدوات قوية ودقيقة، تحتاج شوية تعلم بس النتيجة رائعة!',
        drTip: 'لا تستعجلوا في تعلم البرمجة. كل خبير كان مبتدئ يوماً ما. خذوا وقتكم وفهموا كل خطوة قبل ما تنتقلوا للي بعدها.',
      },
      {
        heading: 'هيكل البرنامج الأساسي',
        content: 'كل برنامج C++ يبدأ بشكل ثابت. مثل البيت اللي لازم يكون له أساس وباب رئيسي. في C++، الباب الرئيسي يسمى main().',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!";
    return 0;
}`,
          language: 'cpp',
          explanation: 'هذا أبسط برنامج C++ ممكن تكتبه. لنفهم كل سطر:',
          lineByLine: [
            { line: 1, explanation: '#include <iostream> - هنا نستدعي مكتبة الإدخال والإخراج. مثل ما تستدعي صديق يساعدك.' },
            { line: 2, explanation: 'using namespace std; - هذا يختصر الكتابة. بدونه لازم تكتب std::cout كل مرة.' },
            { line: 3, explanation: 'int main() - هذه هي الدالة الرئيسية. كل برنامج C++ يبدأ من هنا!' },
            { line: 4, explanation: 'cout << - أداة الطباعة. تكتب النص على الشاشة.' },
            { line: 5, explanation: 'return 0; - يعني "البرنامج انتهى بنجاح". الصفر = كل شي تمام!' },
          ],
        },
      },
      {
        heading: 'أمثلة تدريبية',
        content: 'خلونا نتدرب بأمثلة من السهل للصعب.',
        code: {
          code: `// مثال سهل: طباعة اسمك
#include <iostream>
using namespace std;

int main() {
    cout << "My name is Ali";
    return 0;
}`,
          language: 'cpp',
        },
        drTip: 'جربوا تغيروا الاسم في المثال السابق واكتبوا اسمكم. التطبيق هو سر التعلم!',
      },
      {
        heading: 'مثال متوسط',
        content: 'نلن نطبع عدة أسطر باستخدام endl:',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    cout << "Name: Sara" << endl;
    cout << "Age: 20" << endl;
    cout << "University: Baghdad";
    return 0;
}`,
          language: 'cpp',
        },
        commonMistake: {
          mistake: 'نسيان علامة التنصيص " " حول النص',
          correction: 'كل نص (string) لازم يكون بين علامتي تنصيص مزدوجتين.',
          example: 'cout << Hello;    // ❌ خطأ\ncout << "Hello";   // ✅ صح',
        },
        examQuestion: 'اكتب برنامج C++ يطبع:\nName: [اسمك]\nMajor: Computer Science\nYear: First',
        homework: 'اكتب برنامج C++ يطبع بطاقة تعريف كاملة تحتوي على: الاسم، العمر، التخصص، والجامعة. استخدم endl بين كل سطر.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما هو الغرض من #include <iostream>؟',
        options: ['لتعريف المتغيرات', 'للطباعة على الشاشة وقراءة الإدخال', 'لإنشاء دوال', 'لحساب الرياضيات'],
        correctAnswer: 1,
        explanation: 'مكتبة iostream هي اختصار لـ Input/Output Stream، وتستخدم للطباعة (cout) وقراءة الإدخال (cin).',
      },
      {
        id: 'q2',
        question: 'أي من التالي هو الباب الرئيسي لأي برنامج C++؟',
        options: ['start()', 'main()', 'begin()', 'run()'],
        correctAnswer: 1,
        explanation: 'الدالة main() هي نقطة البداية لكل برنامج C++. بدونها البرنامج ما يشتغل!',
      },
      {
        id: 'q3',
        question: 'ماذا تعني return 0;؟',
        options: ['البرنامج فشل', 'البرنامج انتهى بنجاح', 'أعد تشغيل البرنامج', 'لا شيء مهم'],
        correctAnswer: 1,
        explanation: 'return 0 تعني أن البرنامج اكتمل بنجاح بدون أخطاء. أي قيمة غير الصفر تعني وجود خطأ.',
      },
    ],
  },
  {
    id: 'variables',
    title: 'المتغيرات',
    icon: 'Variable',
    description: 'نتعلم كيف نخزن البيانات في المتغيرات',
    isCompleted: false,
    sections: [
      {
        heading: 'ما هو المتغير؟',
        content: 'المتغير Variable هو مثل صندوق! 📦 تقدر تحط بداخله قيمة، وتقدر تغيرها وقت ما تريد. في البرمجة، نحتاج متغيرات لنخزن البيانات مثل: الأرقام، الأسماء، العمر...',
        analogy: 'تخيلوا المتغير مثل صندوق بريد. كل صندوق له اسم (اسم المتغير) ومحتوى (القيمة). تقدر تغير الرسالة بداخله أي وقت!',
        drTip: 'اختاروا أسماء واضحة للمتغيرات. بدل ما تكتب x، اكتبوا studentAge. الكود يصير أوضح وأجمل!',
      },
      {
        heading: 'كيف نعرف متغير؟',
        content: 'في C++، نعرف المتغير بهذه الطريقة: نوع_البيانات اسم_المتغير = القيمة;',
        code: {
          code: `int age = 20;           // متغير عدد صحيح
string name = "Sara";   // متغير نصي
double gpa = 3.5;       // متغير عدد عشري
char grade = 'A';       // متغير حرف واحد
bool passed = true;     // متغير منطقي (صح/خطأ)`,
          language: 'cpp',
          explanation: 'لكل نوع بيانات استخدامه الخاص. خلونا نفهمها واحد بواحد:',
          lineByLine: [
            { line: 1, explanation: 'int - للأعداد الصحيحة (بدون كسور): العمر، عدد الطلاب...' },
            { line: 2, explanation: 'string - للنصوص: الأسماء، العناوين...' },
            { line: 3, explanation: 'double - للأعداد العشرية: المعدل، الدرجة...' },
            { line: 4, explanation: 'char - لحرف واحد فقط: الدرجة A, B, C...' },
            { line: 5, explanation: 'bool - قيمة منطقية: true (صح) أو false (خطأ)' },
          ],
        },
        commonMistake: {
          mistake: 'استخدام char بدون علامات تنصيص مفردة',
          correction: 'char يأخذ حرف واحد بين علامتي تنصيص مفردتين \' \'. string تأخذ نص بين علامتي تنصيص مزدوجتين " ".',
          example: "char grade = 'A';    // ✅ صح - حرف واحد\nstring name = 'Ali'; // ❌ خطأ - char ما يقبل نص",
        },
      },
      {
        heading: 'مثال عملي',
        content: 'نلن نكتب برنامج كامل يستخدم المتغيرات:',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    string studentName = "Ahmed";
    int studentAge = 19;
    double gpa = 3.75;
    char grade = 'A';
    
    cout << "Student: " << studentName << endl;
    cout << "Age: " << studentAge << endl;
    cout << "GPA: " << gpa << endl;
    cout << "Grade: " << grade << endl;
    
    return 0;
}`,
          language: 'cpp',
        },
        drTip: 'لاحظوا كيف استخدمنا << لربط النصوص مع المتغيرات. نسميها "concatenation" أو ربط السلاسل.',
        examQuestion: 'أي نوع بيانات تختار لتخزين:\n1) رقم هاتف\n2) درجة مادة (85.5)\n3) حالة الطالب (ناجح/راسب)\n4) أول حرف من اسم الطالب',
        homework: 'اكتب برنامج يعرف 5 متغيرات على الأقل (اسم، عمر، معدل، درجة، حالة) ويطبعها بشكل منظم.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'أي نوع بيانات مناسب لتخزين عمر الشخص؟',
        options: ['string', 'double', 'int', 'char'],
        correctAnswer: 2,
        explanation: 'العمر هو عدد صحيح (بدون كسور)، لذا int هو الاختيار الصحيح.',
      },
      {
        id: 'q2',
        question: 'ما الفرق بين char و string؟',
        options: ['لا فرق', 'char لحرف واحد و string لنص كامل', 'char أكبر من string', 'string أسرع من char'],
        correctAnswer: 1,
        explanation: 'char يخزن حرف واحد فقط بين \' \'، بينما string تخزن نص كامل بين " ".',
      },
      {
        id: 'q3',
        question: 'ما输出 هذا الكود؟ int x = 5; cout << x + 3;',
        options: ['x + 3', '8', '53', 'خطأ'],
        correctAnswer: 1,
        explanation: 'x = 5، إذن x + 3 = 8. cout يطبع الناتج 8.',
      },
    ],
  },
  {
    id: 'data-types',
    title: 'أنواع البيانات',
    icon: 'Database',
    description: 'نتعمق في أنواع البيانات وحجم كل نوع',
    isCompleted: false,
    sections: [
      {
        heading: 'جدول أنواع البيانات',
        content: 'في C++، كل نوع بيانات يشغل حجم معين في الذاكرة. هذا مهم خاصة في الامتحانات!',
        code: {
          code: `int x = 10;          // 4 بايت  |  -2,147,483,648 to 2,147,483,647
short y = 100;       // 2 بايت  |  -32,768 to 32,767
long z = 1000000;    // 4-8 بايت |  أعداد كبيرة
float f = 3.14;      // 4 بايت  |  7 أرقام عشرية
double d = 3.14159;  // 8 بايت  |  15 رقم عشري
char c = 'A';        // 1 بايت  |  حرف واحد
bool b = true;       // 1 بايت  |  true أو false`,
          language: 'cpp',
        },
        analogy: 'تخيلوا الذاكرة مثل خزانة ملابس. int هو درج متوسط، short هو درج صغير، و long هو خزانة كبيرة. كل ما كان الحجم أكبر، تقدر تخزن أكثر!',
        drTip: 'في الامتحان الوزاري، اسئلة حجم sizeof() أنواع البيانات تأتي دائماً. احفظوا:\nsizeof(int) = 4, sizeof(char) = 1, sizeof(double) = 8, sizeof(float) = 4',
      },
      {
        heading: 'sizeof() operator',
        content: 'أداة مهمة تعرفك حجم أي نوع بيانات بالبايت:',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    cout << "int: " << sizeof(int) << " bytes" << endl;
    cout << "char: " << sizeof(char) << " bytes" << endl;
    cout << "double: " << sizeof(double) << " bytes" << endl;
    cout << "float: " << sizeof(float) << " bytes" << endl;
    return 0;
}`,
          language: 'cpp',
        },
        examQuestion: 'اكتب برنامج يطبع حجم الأنواع التالية: int, short, long, float, double, char, bool',
        homework: 'اكتب جدول في دفترك يحتوي على: نوع البيانات، الحجم بالبايت، والنطاق (range) لكل نوع. احفظه!',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'كم بايت يشغل نوع double؟',
        options: ['2', '4', '8', '1'],
        correctAnswer: 2,
        explanation: 'double يشغل 8 بايت في الذاكرة، ويستطيع تخزين 15 رقم عشري.',
      },
      {
        id: 'q2',
        question: 'أي نوع يستخدم لحرف واحد فقط؟',
        options: ['string', 'char', 'int', 'bool'],
        correctAnswer: 1,
        explanation: 'char يخزن حرف واحد فقط ويشغل 1 بايت.',
      },
      {
        id: 'q3',
        question: 'ما الناتج؟ sizeof(float) + sizeof(char)',
        options: ['3', '4', '5', '8'],
        correctAnswer: 2,
        explanation: 'sizeof(float) = 4, sizeof(char) = 1. المجموع = 5.',
      },
    ],
  },
  {
    id: 'input-output',
    title: 'الإدخال والإخراج',
    icon: 'Monitor',
    description: 'نتعلم cin و cout - التفاعل مع المستخدم',
    isCompleted: false,
    sections: [
      {
        heading: 'cout - الإخراج (الطباعة)',
        content: 'cout يعني "Character Output". نستخدمه لطباعة أي شيء على الشاشة.',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome!" << endl;
    cout << "Sum = " << 5 + 3 << endl;
    
    int age = 20;
    cout << "Your age is: " << age;
    return 0;
}`,
          language: 'cpp',
        },
      },
      {
        heading: 'cin - الإدخال (القراءة)',
        content: 'cin يعني "Character Input". نستخدمه لقراءة ما يكتبه المستخدم!',
        analogy: 'cin مثل الميكروفون 🎤 - يأخذ صوت المستخدم (الإدخال). cout مثل السماعة 🔊 - يطلع الصوت (الإخراج).',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    string name;
    int age;
    
    cout << "Enter your name: ";
    cin >> name;              // ← نقرأ الاسم
    
    cout << "Enter your age: ";
    cin >> age;               // ← نقرأ العمر
    
    cout << "Hello " << name << ", you are " 
         << age << " years old!" << endl;
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 4, explanation: 'نعرف المتغيرات قبل الاستخدام - name للنص و age للرقم.' },
            { line: 6, explanation: 'cout << "Enter your name: " - نطلب من المستخدم إدخال اسمه.' },
            { line: 7, explanation: 'cin >> name - هنا يتوقف البرنامج وينتظر المستخدم يكتب.' },
            { line: 12, explanation: 'نطبع رسالة ترحيب بالاسم والعمر اللي دخلهم المستخدم.' },
          ],
        },
        commonMistake: {
          mistake: 'استخدام cin >> لقراءة نص يحتوي على مسافات',
          correction: 'cin >> يتوقف عند أول مسافة. لقراءة سطر كامل استخدم getline(cin, variable).',
          example: 'string fullName;\ncin >> fullName;        // ❌ يقرأ كلمة واحدة فقط\ngetline(cin, fullName); // ✅ يقرأ السطر كامل',
        },
        drTip: 'دائماً اكتب رسالة واضحة قبل cin. لا تترك المستخدم يخمن ماذا يجب أن يدخل!',
        examQuestion: 'اكتب برنامج يقرأ درجتين (int) ثم يطبع المعدل (double) ويقول إذا كان الطالب ناجح (>=60) أم راسب.',
        homework: 'اكتب برنامج حاسبة بسيطة: يقرح رقمين ويطبع: المجموع، الفرق، الضرب، والقسمة.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما الفرق بين cin و cout؟',
        options: ['لا فرق', 'cin للإدخال و cout للإخراج', 'cin أسرع من cout', 'cout للإدخال و cin للإخراج'],
        correctAnswer: 1,
        explanation: 'cin = Character Input (قراءة من المستخدم)، cout = Character Output (الطباعة على الشاشة).',
      },
      {
        id: 'q2',
        question: 'ماذا يحدث عند cin >> x;؟',
        options: ['يطبع x', 'يتوقف البرنامج وينتظر الإدخال', 'ينهي البرنامج', 'لا شيء'],
        correctAnswer: 1,
        explanation: 'البرنامج يتوقف عند cin وينتظر المستخدم يكتب قيمة ويضغط Enter.',
      },
      {
        id: 'q3',
        question: 'أي دالة تقرأ سطر كامل يحتوي مسافات؟',
        options: ['cin >>', 'getline()', 'scanf()', 'cout <<'],
        correctAnswer: 1,
        explanation: 'getline(cin, variable) تقرأ السطر كامل بما فيه المسافات. cin >> يتوقف عند أول مسافة.',
      },
    ],
  },
  {
    id: 'if-else',
    title: 'If / Else',
    icon: 'GitBranch',
    description: 'اتخاذ القرارات في البرمجة',
    isCompleted: false,
    sections: [
      {
        heading: 'جملة الشرط if',
        content: 'جملة if تتيح للبرنامج يتخذ قرارات! مثل الإشارة المرورية: إذا كان اللون أخضر تمشي، إذا أحمر توقف.',
        analogy: 'تخيل إشارة مرورية 🚦. if (اللون أخضر) { تمشي } else if (اللون أصفر) { استعد } else { توقف }',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    int grade;
    cout << "Enter your grade: ";
    cin >> grade;
    
    if (grade >= 90) {
        cout << "Excellent! A" << endl;
    } else if (grade >= 80) {
        cout << "Very Good! B" << endl;
    } else if (grade >= 70) {
        cout << "Good! C" << endl;
    } else if (grade >= 60) {
        cout << "Pass! D" << endl;
    } else {
        cout << "Fail. Study harder!" << endl;
    }
    
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 6, explanation: 'نقرأ درجة الطالب من المستخدم.' },
            { line: 8, explanation: 'if (grade >= 90) - نتحقق: هل الدرجة 90 أو أكثر؟' },
            { line: 10, explanation: 'else if (grade >= 80) - إذا ما تحقق الشرط الأول، نتحقق من هذا.' },
            { line: 16, explanation: 'else - إذا ما تحقق أي شرط، نفذ هذا (الطالب راسب).' },
          ],
        },
      },
      {
        heading: 'معاملات المقارنة',
        content: 'هذه المعاملات نستخدمها داخل if:',
        code: {
          code: `// ==  يساوي        (x == 5)
// !=  لا يساوي      (x != 5)
// >   أكبر من       (x > 5)
// <   أصغر من       (x < 5)
// >=  أكبر أو يساوي (x >= 5)
// <=  أصغر أو يساوي (x <= 5)

// مثال: التحقق من العدد الزوجي
int num = 10;
if (num % 2 == 0) {
    cout << "Even number" << endl;
} else {
    cout << "Odd number" << endl;
}`,
          language: 'cpp',
        },
        commonMistake: {
          mistake: 'خلط بين = و ==',
          correction: '= تعني "اسند" (assignment)، == تعني "هل يساوي؟" (comparison). في if نستخدم == فقط!',
          example: 'if (x = 5)   // ❌ خطأ! هذا يسند 5 لـ x\nif (x == 5)  // ✅ صح! هذا يقارن',
        },
        examQuestion: 'اكتب برنامج يقرح ثلاث درجات ويطبع الأكبر منها. استخدم if فقط.',
        homework: 'اكتب برنامج "آلة حاسبة ذكية": يقرح رقمين وعملية (+, -, *, /) ثم يطبع الناتج. اختر العملية باستخدام if.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما الفرق بين = و == في C++؟',
        options: ['لا فرق', '= للإسناد و == للمقارنة', '= أسرع من ==', '== للإسناد و = للمقارنة'],
        correctAnswer: 1,
        explanation: '= تعني "ضع القيمة في المتغير" (assignment)، بينما == تعني "هل القيمتان متساويتان؟" (comparison).',
      },
      {
        id: 'q2',
        question: 'ماذا يطبع هذا الكود؟ int x = 7; if (x % 2 == 0) cout << "Even"; else cout << "Odd";',
        options: ['Even', 'Odd', '7', 'خطأ'],
        correctAnswer: 1,
        explanation: '7 % 2 = 1 (الباقي من القسمة على 2). إذن الشرط x % 2 == 0 يكون false، ويطبع "Odd".',
      },
      {
        id: 'q3',
        question: 'ما هو else if؟',
        options: ['بديل عن if', 'شرط إضافي يفحص إذا فشل الشرط الأول', 'نهاية if', 'لا شيء'],
        correctAnswer: 1,
        explanation: 'else if تفحص شرطاً جديداً فقط إذا فشل الشرط السابق. تستخدم لاختبار عدة احتمالات.',
      },
    ],
  },
  {
    id: 'switch',
    title: 'Switch',
    icon: 'ToggleRight',
    description: 'بديل أنيق لـ if-else المتكرر',
    isCompleted: false,
    sections: [
      {
        heading: 'متى نستخدم switch؟',
        content: 'switch يستخدم عندما نريد مقارنة متغير واحد بقيم متعددة. هو أنظف وأجمل من if-else المتكرر!',
        analogy: 'switch مثل قائمة الطعام في المطعم 🍽️. تختار رقم الوجبة (case) والنادل يجيبها لك. break يعني "خلاص كفاية"!',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    int day;
    cout << "Enter day number (1-7): ";
    cin >> day;
    
    switch(day) {
        case 1:
            cout << "Saturday" << endl;
            break;
        case 2:
            cout << "Sunday" << endl;
            break;
        case 3:
            cout << "Monday" << endl;
            break;
        case 4:
            cout << "Tuesday" << endl;
            break;
        case 5:
            cout << "Wednesday" << endl;
            break;
        case 6:
            cout << "Thursday" << endl;
            break;
        case 7:
            cout << "Friday" << endl;
            break;
        default:
            cout << "Invalid day!" << endl;
    }
    return 0;
}`,
          language: 'cpp',
        },
      },
      {
        heading: 'قواعد مهمة لـ switch',
        content: '',
        code: {
          code: `// 1. switch يقبل فقط: int, char, enum
// 2. كل case يجب أن ينتهي بـ break
// 3. default اختياري لكنه جيدpractice

// مثال بـ char:
char grade;
cout << "Enter grade (A-F): ";
cin >> grade;

switch(grade) {
    case 'A': cout << "Excellent!"; break;
    case 'B': cout << "Very Good!"; break;
    case 'C': cout << "Good!"; break;
    case 'D': cout << "Pass!"; break;
    case 'F': cout << "Fail!"; break;
    default:  cout << "Invalid grade!";
}`,
          language: 'cpp',
        },
        commonMistake: {
          mistake: 'نسيان break بعد case',
          correction: 'بدون break، البرنامج يستمر ينفذ الـ cases التالية ("fall-through"). هذا خطأ شائع جداً!',
          example: 'case 1:\n    cout << "One";\n    // ❌ نسينا break!\ncase 2:\n    cout << "Two";\n    break;\n// لو أدخل 1، يطبع: OneTwo!',
        },
        examQuestion: 'اكتب برنامج حاسبة باستخدام switch: يقرح رقمين وعملية (+, -, *, /) ثم يطبع الناتج.',
        homework: 'اكتب برنامج يحول الأرقام 1-12 إلى أسماء الأشهر (January-December) باستخدام switch.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'متى نفضل switch على if-else؟',
        options: ['دائماً', 'عند مقارنة متغير واحد بعدة قيم', 'عند الشرط المعقد', 'لا نستخدم switch أبداً'],
        correctAnswer: 1,
        explanation: 'switch أنظف عند مقارنة متغير واحد (int أو char) بعدة قيم محددة.',
      },
      {
        id: 'q2',
        question: 'ماذا يحدث إذا نسينا break في case؟',
        options: ['خطأ compile', 'ينفذ الـ case الحالي والتالي', 'يتوقف البرنامج', 'لا شيء'],
        correctAnswer: 1,
        explanation: 'بدون break، ينفذ "fall-through" ويستمر في الـ cases التالية حتى يلقى break.',
      },
      {
        id: 'q3',
        question: 'أي نوع بيانات لا يمكن استخدامه في switch؟',
        options: ['int', 'char', 'string', 'enum'],
        correctAnswer: 2,
        explanation: 'switch لا يقبل string في C++. استخدم if-else إذا أردت مقارنة نصوص.',
      },
    ],
  },
  {
    id: 'loops',
    title: 'الحلقات التكرارية',
    icon: 'Repeat',
    description: 'for, while, do-while - تكرار الكود',
    isCompleted: false,
    sections: [
      {
        heading: 'حلقة for',
        content: 'حلقة for تكرر كوداً معيناً عدد معين من المرات. مثل ما تقول "كرر هذا 10 مرات"!',
        analogy: 'تخيلوا for مثل طباخ يعد 10 كبات شاي ☕. هو يعرف العدد من البداية، يعد حتى 10، ويوقف!',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    // for (بداية; شرط; زيادة)
    for (int i = 1; i <= 5; i++) {
        cout << "Count: " << i << endl;
    }
    // Output: Count: 1, 2, 3, 4, 5
    
    // طباعة الأعداد الزوجية
    for (int i = 2; i <= 10; i += 2) {
        cout << i << " ";
    }
    // Output: 2 4 6 8 10
    
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 5, explanation: 'int i = 1 - البداية: نبدأ العداد من 1.' },
            { line: 5, explanation: 'i <= 5 - الشرط: استمر طالما i أصغر أو يساوي 5.' },
            { line: 5, explanation: 'i++ - الزيادة: زد العداد بواحد بعد كل تكرار.' },
            { line: 6, explanation: 'هذا الكود يتكرر 5 مرات، كل مرة i قيمة مختلفة.' },
          ],
        },
        drTip: 'i++ تعني "زد i بواحد". i-- تعني "نقص i بواحد". i+=2 تعني "زد i بثنين". سهلة مو؟',
      },
      {
        heading: 'حلقة while',
        content: 'while تكرر كوداً طالما شرط معين متحقق. نستخدمها عندما لا نعرف عدد التكرارات مسبقاً.',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    int num = 1;
    
    while (num <= 5) {
        cout << num << " ";
        num++;  // مهم جداً! بدونه حلقة لانهائية
    }
    // Output: 1 2 3 4 5
    
    // مثال: قراءة أرقام حتى يدخل المستخدم -1
    int n;
    cout << "Enter numbers (-1 to stop): ";
    cin >> n;
    
    while (n != -1) {
        cout << "You entered: " << n << endl;
        cin >> n;
    }
    
    return 0;
}`,
          language: 'cpp',
        },
        commonMistake: {
          mistake: 'نسيان تحديث شرط while داخل الحلقة',
          correction: 'إذا ما تغير الشرط داخل while، الحلقة تشتغل للأبد! هذا يسمى "Infinite Loop".',
          example: 'int i = 1;\nwhile (i <= 5) {\n    cout << i;\n    // ❌ نسينا i++!\n}\n// البرنامج يطبع 111111... للأبد!',
        },
      },
      {
        heading: 'حلقة do-while',
        content: 'do-while شبيهة بـ while بس تتنفذ مرة واحدة على الأقل قبل ما تفحص الشرط!',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    int choice;
    
    do {
        cout << "\n--- Menu ---" << endl;
        cout << "1. Print Hello" << endl;
        cout << "2. Print Bye" << endl;
        cout << "0. Exit" << endl;
        cout << "Enter choice: ";
        cin >> choice;
        
        if (choice == 1) cout << "Hello!" << endl;
        else if (choice == 2) cout << "Bye!" << endl;
        
    } while (choice != 0);
    
    cout << "Goodbye!" << endl;
    return 0;
}`,
          language: 'cpp',
        },
        examQuestion: 'اكتب برنامج يطبع جدول الضرب من 1 إلى 5 باستخدام for متداخلة (nested loops).',
        homework: 'اكتب برنامج يحسب مجموعة أرقام يدخلها المستخدم. استخدم while ويتوقف عند إدخال صفر.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما الفرق بين for و while؟',
        options: ['لا فرق', 'for عندما نعرف العدد، while عندما لا نعرف', 'for أبطأ', 'while لا يستخدم شرط'],
        correctAnswer: 1,
        explanation: 'for: نستخدمها عندما نعرف عدد التكرارات. while: نستخدمها عندما يعتمد التكرار على شرط.',
      },
      {
        id: 'q2',
        question: 'ماذا يطبع هذا الكود؟ for(int i=0; i<3; i++) cout << i;',
        options: ['012', '123', '01', '0123'],
        correctAnswer: 0,
        explanation: 'i يبدأ من 0 ويستمر طالما i < 3 (يعني 0, 1, 2). الناتج: 012.',
      },
      {
        id: 'q3',
        question: 'ما هي "Infinite Loop"؟',
        options: ['حلقة سريعة', 'حلقة لانهائية لا تنتهي', 'حلقة جميلة', 'خطأ برمجي'],
        correctAnswer: 1,
        explanation: 'Infinite Loop تحدث عندما يكون الشرط دائماً true والبرنامج يعلق في الحلقة للأبد.',
      },
    ],
  },
  {
    id: 'arrays-1d',
    title: 'المصفوفات 1D',
    icon: 'List',
    description: 'تخزين مجموعة من البيانات في متغير واحد',
    isCompleted: false,
    sections: [
      {
        heading: 'ما هي المصفوفة؟',
        content: 'المصفوفة Array هي مجموعة من القيم المتشابهة مخزنة في مكان واحد. مثل صف طلاب في القاعة - كل طالب له رقم (index)!',
        analogy: 'تخيلوا المصفوفة مثل خزانة بها عدّة أدراج 📚. كل درج له رقم (index)، وكل درج يحتوي على قيمة. الدرج الأول رقمه 0!',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    // طريقة 1: تعريف وتهيئة
    int marks[5] = {90, 85, 70, 95, 88};
    
    // طريقة 2: تعريف ثم ملء
    int ages[3];
    ages[0] = 20;
    ages[1] = 19;
    ages[2] = 21;
    
    // الوصول للعناصر
    cout << "First mark: " << marks[0] << endl;   // 90
    cout << "Second age: " << ages[1] << endl;    // 19
    
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 4, explanation: 'int marks[5] - مصفوفة من 5 أعداد صحيحة. العناصر: marks[0] إلى marks[4].' },
            { line: 5, explanation: '{90, 85, 70, 95, 88} - القيم الأولية للمصفوفة.' },
            { line: 11, explanation: 'marks[0] - أول عنصر (الرقم 90). تذكروا: العد يبدأ من 0!'},
          ],
        },
        commonMistake: {
          mistake: 'الوصول إلى index خارج حدود المصفوفة',
          correction: 'إذا عرفت مصفوفة بحجم 5، العناصر الصحيحة هي 0,1,2,3,4 فقط. marks[5] يسبب خطأ!',
          example: 'int arr[5];\ncout << arr[5];  // ❌ خطأ! العناصر 0-4 فقط\ncout << arr[4];  // ✅ صح - آخر عنصر',
        },
        drTip: 'احفظوا هذه القاعدة الذهبية: أول عنصر = index 0، آخر عنصر = index (size-1). هذه أشهر خطأ في الامتحانات!',
      },
      {
        heading: 'طباعة المصفوفة باستخدام for',
        content: 'نستخدم for لنمر على كل عناصر المصفوفة ونطبعها:',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    int numbers[5] = {10, 20, 30, 40, 50};
    
    cout << "Array elements:" << endl;
    for (int i = 0; i < 5; i++) {
        cout << "numbers[" << i << "] = " << numbers[i] << endl;
    }
    
    // حساب المجموع
    int sum = 0;
    for (int i = 0; i < 5; i++) {
        sum += numbers[i];  // أو: sum = sum + numbers[i]
    }
    cout << "Sum = " << sum << endl;
    cout << "Average = " << sum / 5.0 << endl;
    
    return 0;
}`,
          language: 'cpp',
        },
        examQuestion: 'اكتب برنامج يقرح 10 درجات في مصفوفة، ثم يطبع: الدرجة الأعلى، الأقل، والمعدل.',
        homework: 'اكتب برنامج يعكس مصفوفة (reverse). إذا كانت {1,2,3,4,5} تصبح {5,4,3,2,1}.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما هو index أول عنصر في المصفوفة؟',
        options: ['1', '0', 'size', '-1'],
        correctAnswer: 1,
        explanation: 'في C++، indexing يبدأ من 0. أول عنصر هو arr[0] وليس arr[1].',
      },
      {
        id: 'q2',
        question: 'إذا عرفنا int arr[5]، ما هو آخر index صحيح؟',
        options: ['5', '4', '6', '0'],
        correctAnswer: 1,
        explanation: 'حجم المصفوفة 5، العناصر هي arr[0], arr[1], arr[2], arr[3], arr[4]. آخر index = 4.',
      },
      {
        id: 'q3',
        question: 'كيف نحسب عدد عناصر المصفوفة؟',
        options: ['sizeof(arr)', 'sizeof(arr) / sizeof(arr[0])', 'arr.length', 'arr.size()'],
        correctAnswer: 1,
        explanation: 'في C++، sizeof(arr) يعطي الحجم الكلي بالبايت. نقسم على sizeof عنصر واحد لنحصل على العدد.',
      },
    ],
  },
  {
    id: 'arrays-2d',
    title: 'المصفوفات 2D',
    icon: 'Grid3x3',
    description: 'مصفوفة ثنائية البعد - الجداول والمصفوفات المربعة',
    isCompleted: false,
    sections: [
      {
        heading: 'المصفوفة الثنائية',
        content: 'مصفوفة 2D هي مصفوفة من مصفوفات! مثل جدول Excel يصفوف وأعمدة. نستخدمها لتمثيل البيانات المجدولة.',
        analogy: 'تخيلوا مصفوفة 2D مثل قاعة امتحانات 🪑. الصفوف = row، المقاعد في كل صف = column. المقعد [صف 2, مقعد 3] = arr[2][3].',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    // تعريف مصفوفة 2D: 3 صفوف × 4 أعمدة
    int matrix[3][4] = {
        {1, 2, 3, 4},     // الصف 0
        {5, 6, 7, 8},     // الصف 1
        {9, 10, 11, 12}   // الصف 2
    };
    
    // طباعة المصفوفة
    cout << "Matrix:" << endl;
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            cout << matrix[i][j] << "\t";
        }
        cout << endl;
    }
    
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 5, explanation: 'int matrix[3][4] - مصفوفة 3 صفوف و 4 أعمدة = 12 عنصر.' },
            { line: 12, explanation: 'الحلقة الخارجية (i) تمشي على الصفوف.' },
            { line: 13, explanation: 'الحلقة الداخلية (j) تمشي على الأعمدة في كل صف.' },
          ],
        },
        drTip: 'تذكروا: arr[i][j] يعني "الصف i، العمود j". i = row (عمودي)، j = column (أفقي).',
      },
      {
        heading: 'قراءة وطباعة مصفوفة مربعة',
        content: 'المصفوفة المربعة (n×n) مهمة جداً في الامتحانات:',
        code: {
          code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter matrix size: ";
    cin >> n;
    
    int arr[10][10];  // أقصى حجم
    
    // قراءة
    cout << "Enter elements:" << endl;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            cin >> arr[i][j];
    
    // طباعة
    cout << "\nMatrix:" << endl;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++)
            cout << arr[i][j] << "\t";
        cout << endl;
    }
    
    return 0;
}`,
          language: 'cpp',
        },
        examQuestion: 'اكتب برنامج يقرح مصفوفة 3×3 ويطبع:\n1) مجموع كل صف\n2) مجموع كل عمود\n3) مجموع كل العناصر',
        homework: 'اكتب برنامج يعرف إذا كانت مصفوفة متماثلة (symmetric) أم لا.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'كم عنصراً في مصفوفة int arr[3][4]؟',
        options: ['7', '12', '3', '4'],
        correctAnswer: 1,
        explanation: '3 صفوف × 4 أعمدة = 12 عنصر.',
      },
      {
        id: 'q2',
        question: 'arr[1][2] يعني أي عنصر؟',
        options: ['الصف 1 العمود 2', 'الصف 2 العمود 3', 'الصف 1 العمود 1', 'الصف 0 العمود 2'],
        correctAnswer: 0,
        explanation: 'arr[row][col] = الصف رقم 1، العمود رقم 2. (تذكروا: العد يبدأ من 0!)',
      },
      {
        id: 'q3',
        question: 'ما هو الحجم (bytes) لـ int arr[2][3]؟',
        options: ['5', '6', '24', '12'],
        correctAnswer: 2,
        explanation: '2×3 = 6 عناصر. int = 4 bytes. المجموع = 6 × 4 = 24 bytes.',
      },
    ],
  },
  {
    id: 'main-diagonal',
    title: 'القطر الرئيسي',
    icon: 'Minus',
    description: 'العناصر اللي index الصف = index العمود',
    isCompleted: false,
    sections: [
      {
        heading: 'ما هو القطر الرئيسي؟',
        content: 'في المصفوفة المربعة (n×n)، القطر الرئيسي Main Diagonal هو العناصر اللي رقم الصف يساوي رقم العمود: arr[i][i].',
        analogy: 'تخيلوا قطر المصفوفة مثل الشارع الرئيسي في المدينة 🛣️. يبدأ من الزاوية العلوية اليسرى (0,0) وينزل بخط مستقيم إلى الزاوية السفلية اليمنى.',
        code: {
          code: `// القطر الرئيسي: arr[0][0], arr[1][1], arr[2][2], ...
// الشرط: i == j

#include <iostream>
using namespace std;

int main() {
    int arr[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    
    cout << "Main Diagonal: ";
    for (int i = 0; i < 3; i++) {
        cout << arr[i][i] << " ";
    }
    // Output: 1 5 9
    
    // مجموع القطر الرئيسي
    int sum = 0;
    for (int i = 0; i < 3; i++)
        sum += arr[i][i];
    cout << "\nSum = " << sum << endl;  // 15
    
    return 0;
}`,
          language: 'cpp',
        },
        drTip: 'القاعدة الذهبية: القطر الرئيسي = arr[i][i] حيث i == j. سهلة جداً، بس تأتي دائماً في الامتحان!',
      },
      {
        heading: 'القطر الرئيسي: مثال متقدم',
        content: 'مسائل شائعة في الامتحان: طباعة القطر، المجموع، والتحقق من المصفوفات الخاصة.',
        code: {
          code: `// طباعة المصفوفة مع تمييز القطر الرئيسي
#include <iostream>
using namespace std;

int main() {
    int arr[4][4];
    cout << "Enter 4x4 matrix:" << endl;
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++)
            cin >> arr[i][j];
    
    cout << "\nMatrix (diagonal highlighted):" << endl;
    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 4; j++) {
            if (i == j)
                cout << "[" << arr[i][j] << "]" << "\t";
            else
                cout << arr[i][j] << "\t";
        }
        cout << endl;
    }
    return 0;
}`,
          language: 'cpp',
        },
        examQuestion: 'اكتب برنامج يتحقق إذا كانت جميع عناصر القطر الرئيسي في مصفوفة 4×4 أكبر من 10.',
        homework: 'اكتب برنامج يبدل عناصر القطر الرئيسي مع القطر الثانوي في مصفوفة 3×3.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما هو شرط القطر الرئيسي؟',
        options: ['i + j == n', 'i == j', 'i > j', 'i < j'],
        correctAnswer: 1,
        explanation: 'القطر الرئيسي: العناصر اللي رقم الصف يساوي رقم العمود (i == j).',
      },
      {
        id: 'q2',
        question: 'كم عنصراً في القطر الرئيسي لمصفوفة 5×5؟',
        options: ['25', '10', '5', '3'],
        correctAnswer: 2,
        explanation: 'في مصفوفة n×n، القطر الرئيسي يحتوي على n عنصر (arr[0][0] إلى arr[n-1][n-1]).',
      },
      {
        id: 'q3',
        question: 'ما عناصر القطر الرئيسي في مصفوفة 3×3؟',
        options: ['arr[0][2], arr[1][1], arr[2][0]', 'arr[0][0], arr[1][1], arr[2][2]', 'arr[0][1], arr[1][1], arr[2][1]', 'arr[1][0], arr[1][1], arr[1][2]'],
        correctAnswer: 1,
        explanation: 'arr[0][0], arr[1][1], arr[2][2] - حيث i == j دائماً.',
      },
    ],
  },
  {
    id: 'secondary-diagonal',
    title: 'القطر الثانوي',
    icon: 'MinusDiagonal',
    description: 'العناصر اللي i + j = n - 1',
    isCompleted: false,
    sections: [
      {
        heading: 'ما هو القطر الثانوي؟',
        content: 'القطر الثانوي Secondary Diagonal يبدأ من الزاوية العلوية اليمنى وينتهي في الزاوية السفلية اليسرى. شرطه: i + j == n - 1.',
        analogy: 'القطر الثانوي مثل الوردة المقلوبة 🌹! يبدأ من أعلى اليمين وينزل لأسفل اليسار. تذكروا: i + j دائماً يساوي n-1.',
        code: {
          code: `// القطر الثانوي: i + j == n - 1
// مثال لـ 3×3: arr[0][2], arr[1][1], arr[2][0]

#include <iostream>
using namespace std;

int main() {
    int n = 3;
    int arr[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    
    cout << "Secondary Diagonal: ";
    for (int i = 0; i < n; i++) {
        cout << arr[i][n - 1 - i] << " ";
    }
    // Output: 3 5 7
    
    // أو بالطريقة الثانية:
    cout << "\nAlternative: ";
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i + j == n - 1)
                cout << arr[i][j] << " ";
        }
    }
    // Output: 3 5 7
    
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 12, explanation: 'arr[i][n-1-i] - الصف i والعمود (n-1-i). مثلاً: i=0 → j=2, i=1 → j=1, i=2 → j=0.' },
            { line: 19, explanation: 'i + j == n - 1 - الشرط العام للقطر الثانوي. أنظف وأفهم!' },
          ],
        },
        drTip: 'حفظوا القاعدتين:\nالقطر الرئيسي: i == j\nالقطر الثانوي: i + j == n - 1\nهذين دائماً يجيون في الامتحان الوزاري!',
        examQuestion: 'اكتب برنامج يطبع كل من القطر الرئيسي والثانوي لمصفوفة 4×4 مع المجموع لكل قطر.',
        homework: 'اكتب برنامج يطبع المصفوفة بحيث العناصر فوق القطر الرئيسي تكون صفر.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما هو شرط القطر الثانوي لمصفوفة n×n؟',
        options: ['i == j', 'i + j == n - 1', 'i > j', 'i < j'],
        correctAnswer: 1,
        explanation: 'القطر الثانوي: i + j == n - 1. مثال: في 3×3، arr[0][2]: 0+2 = 3-1 = 2 ✅',
      },
      {
        id: 'q2',
        question: 'ما عناصر القطر الثانوي في مصفوفة 4×4؟',
        options: ['arr[0][0], arr[1][1], arr[2][2], arr[3][3]', 'arr[0][3], arr[1][2], arr[2][1], arr[3][0]', 'arr[0][1], arr[1][2], arr[2][3]', 'arr[3][0], arr[3][1], arr[3][2], arr[3][3]'],
        correctAnswer: 1,
        explanation: 'i + j = 3: arr[0][3], arr[1][2], arr[2][1], arr[3][0].',
      },
      {
        id: 'q3',
        question: 'ما الفرق بين القطر الرئيسي والثانوي؟',
        options: ['لا فرق', 'الرئيسي i==j والثانوي i+j==n-1', 'الثانوي أطول', 'الرئيسي فوق والثانوي تحت'],
        correctAnswer: 1,
        explanation: 'الرئيسي: i == j (من أعلى يسار لأسفل يمين)، الثانوي: i + j == n-1 (من أعلى يمين لأسفل يسار).',
      },
    ],
  },
  {
    id: 'functions',
    title: 'الدوال',
    icon: 'FunctionSquare',
    description: 'تقسيم البرنامج إلى دوال منفصلة',
    isCompleted: false,
    sections: [
      {
        heading: 'ما هي الدالة؟',
        content: 'الدالة Function هي مجموعة من الأوامر نعطيها اسم، ونستدعيها كل ما نحتاجها. مثل آلة حاسبة: تدخل قيم، تشتغل، ويطلع ناتج!',
        analogy: 'تخيلوا الدالة مثل وصفة طبخ 🍳. تكتب الوصفة مرة واحدة (تعريف الدالة)، وبعدين تستخدمها كل ما تريد تطبخ نفس الاكلة (استدعاء الدالة)!',
        code: {
          code: `#include <iostream>
using namespace std;

// تعريف الدالة (Function Definition)
int add(int a, int b) {
    int result = a + b;
    return result;
}

// دالة بدون return (void)
void printWelcome() {
    cout << "Welcome to C++!" << endl;
}

int main() {
    printWelcome();  // استدعاء
    
    int sum = add(5, 3);   // استدعاء مع return
    cout << "5 + 3 = " << sum << endl;
    
    cout << "10 + 20 = " << add(10, 20) << endl;
    
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 4, explanation: 'int add(int a, int b) - الدالة تأخذ رقمين وتعيد مجموعهم (int).' },
            { line: 5, explanation: 'return result - ترجع الناتج للمكان اللي استدعاها.' },
            { line: 10, explanation: 'void - تعني "ما ترجع شي". تستخدم للطباعة والمهام.' },
            { line: 15, explanation: 'printWelcome() - استدعاء الدالة. ينفذ الكود اللي داخلها.' },
          ],
        },
        commonMistake: {
          mistake: 'نسيان return في دالة غير void',
          correction: 'أي دالة نوعها int, double, char... يجب أن تحتوي على return. فقط void لا تحتاج return.',
          example: 'int getNum() {\n    int x = 5;\n    // ❌ نسينا return!\n}\n\n// الصح:\nint getNum() {\n    int x = 5;\n    return x;  // ✅\n}',
        },
      },
      {
        heading: 'أنواع الدوال في الامتحان',
        content: 'الامتحانات تحب هالأنواع من الدوال:',
        code: {
          code: `// 1. دالة بـ Pass by Value
void doubleValue(int x) {
    x = x * 2;  // يتغير هنا فقط
    cout << "Inside: " << x << endl;
}

// 2. دالة بـ Pass by Reference (مهم!)
void doubleValueRef(int &x) {
    x = x * 2;  // يتغير في الأصلي أيضاً!
}

// 3. دالة متعددة الاستدعاء (Overloading)
int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }

int main() {
    int num = 5;
    doubleValue(num);      // num يبقى 5
    doubleValueRef(num);   // num يصير 10!
    cout << "num = " << num << endl;
    return 0;
}`,
          language: 'cpp',
        },
        drTip: '& (ampersand) قبل اسم المتغير تعني "مرجع". أي تغيير داخل الدالة يؤثر على المتغير الأصلي. هذا موضوع مهم في الامتحان!',
        examQuestion: 'اكتب دالة اسمها isPrime ترجع true إذا كان الرقم أولي و false إذا لا. اختبرها في main.',
        homework: 'اكتب دالة لحساب: المجموع، المعدل، الأعلى، والأقل لمصفوفة 1D. اختبرها في main.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما هو الفرق بين Pass by Value و Pass by Reference؟',
        options: ['لا فرق', 'Value ينسخ والـ Reference يؤثر على الأصلي', 'Reference أسرع', 'Value لا يعمل'],
        correctAnswer: 1,
        explanation: 'Pass by Value ينسخ القيمة فقط. Pass by Reference (بـ &) يعدل المتغير الأصلي مباشرة.',
      },
      {
        id: 'q2',
        question: 'ماذا تعني void في دالة؟',
        options: ['ترجع صفر', 'لا ترجع أي قيمة', 'ترجع نص', 'دالة فارغة'],
        correctAnswer: 1,
        explanation: 'void تعني الدالة لا ترجع أي قيمة. تستخدم للطباعة أو تنفيذ مهمة بدون ناتج.',
      },
      {
        id: 'q3',
        question: 'ما هو Function Overloading؟',
        options: ['دالة ثقيلة', 'دوال بنفس الاسم وبأنواع مختلفة', 'خطأ', 'دالة كبيرة'],
        correctAnswer: 1,
        explanation: 'Overloading: دوال بنفس الاسم لكن بارامترات مختلفة (int add vs double add).',
      },
    ],
  },
  {
    id: 'oop-basics',
    title: 'أساسيات OOP',
    icon: 'Box',
    description: 'البرمجة الكائنية - Classes و Objects',
    isCompleted: false,
    sections: [
      {
        heading: 'ما هي البرمجة الكائنية OOP؟',
        content: 'OOP = Object Oriented Programming. بدل ما نكتب كود عشوائي، نفكر بالعالم كأشياء (Objects). كل شيء له خصائص (Attributes) وسلوك (Methods).',
        analogy: 'تخيلوا طالب في الجامعة 👨‍🎓. عنده:\n- خصائص: الاسم، العمر، المعدل (Attributes/Data Members)\n- سلوك: يدرس، يمتحن، ينجح (Methods/Member Functions)\nهذا هو الـ Object! والـ Class هي "القالب" اللي ننشئ منه الطلاب.',
        code: {
          code: `#include <iostream>
using namespace std;

// Class = القالب
class Student {
public:
    // Attributes (خصائص)
    string name;
    int age;
    double gpa;
    
    // Methods (سلوكيات)
    void study() {
        cout << name << " is studying!" << endl;
    }
    
    void display() {
        cout << "Name: " << name << endl;
        cout << "Age: " << age << endl;
        cout << "GPA: " << gpa << endl;
    }
};

int main() {
    // Object = نسخة من القالب
    Student s1;  // إنشاء object
    
    s1.name = "Ahmed";   // تعيين الخصائص
    s1.age = 20;
    s1.gpa = 3.5;
    
    s1.display();   // استدعاء الدالة
    s1.study();
    
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 4, explanation: 'class Student - نعرف قالباً اسمه "طالب".' },
            { line: 7, explanation: 'public: - الخصائص والدوال اللي بعدها يمكن الوصول لها من main.' },
            { line: 22, explanation: 'Student s1 - إنشاء object من class Student. s1 هو طالب حقيقي!' },
            { line: 24, explanation: 's1.name = "Ahmed" - نملأ خصائص الطلاب.' },
          ],
        },
      },
      {
        heading: 'Access Modifiers (public, private, protected)',
        content: 'هذه تحدد من يقدر يوصل للبيانات:',
        code: {
          code: `class BankAccount {
private:
    double balance;  // لا أحد يوصل مباشرة!
    
public:
    string ownerName;
    
    // Setter (للوضع)
    void setBalance(double amount) {
        if (amount >= 0)
            balance = amount;
    }
    
    // Getter (للقراءة)
    double getBalance() {
        return balance;
    }
    
    void deposit(double amount) {
        if (amount > 0)
            balance += amount;
    }
};

int main() {
    BankAccount account;
    account.ownerName = "Sara";
    account.setBalance(1000);    // ✅ صح
    // account.balance = 500;    // ❌ خطأ! private
    
    account.deposit(500);
    cout << "Balance: " << account.getBalance() << endl;
    return 0;
}`,
          language: 'cpp',
        },
        drTip: 'private = الخزنة 🔒 (ما أحد يوصل مباشرة). public = الباب الرئيسي 🚪 (الكل يقدر يدخل). protected = للوراثة فقط.',
        examQuestion: 'اكتب class اسمه Car يحتوي على: private (price), public (brand, year), ودوال setter/getter للـ price.',
        homework: 'اكتب class Circle يحتوي على radius (private) ودوال: setRadius, getArea, getCircumference.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما هو الفرق بين Class و Object؟',
        options: ['لا فرق', 'Class هو القالب و Object هو النسخة', 'Class أسرع', 'Object أكبر'],
        correctAnswer: 1,
        explanation: 'Class = القالب/التصميم. Object = النسخة الحقيقية المنشأة من القالب.',
      },
      {
        id: 'q2',
        question: 'لماذا نستخدم private؟',
        options: ['للسرعة', 'لحماية البيانات', 'للحجم الأصغر', 'لا سبب'],
        correctAnswer: 1,
        explanation: 'private يحمي البيانات من التعديل المباشر. نستخدم setters و getters للوصول الآمن.',
      },
      {
        id: 'q3',
        question: 'ما هي Getter و Setter؟',
        options: ['أدوات', 'دوال للوصول وتعديل private data', 'متغيرات', 'أنواع بيانات'],
        correctAnswer: 1,
        explanation: 'Getter: دالة تقرأ private data. Setter: دالة تعدل private data بشكل آمن.',
      },
    ],
  },
  {
    id: 'constructors',
    title: 'Constructors',
    icon: 'Hammer',
    description: 'البناء التلقائي للـ Objects',
    isCompleted: false,
    sections: [
      {
        heading: 'ما هو Constructor؟',
        content: 'Constructor هو دالة خاصة تشتغل تلقائياً عند إنشاء Object. اسمها نفس اسم الـ Class. نستخدمه لتهيئة القيم الأولية!',
        analogy: 'Constructor مثل مفتاح السيارة 🚗. لما تدخل المفتاح (تنشئ Object)، السيارة تشتغل تلقائياً وتجهز نفسها (تهيئة القيم)!',
        code: {
          code: `#include <iostream>
using namespace std;

class Student {
public:
    string name;
    int age;
    
    // Constructor (بدون return type!)
    Student(string n, int a) {
        name = n;
        age = a;
        cout << "Student created!" << endl;
    }
    
    void display() {
        cout << name << " - " << age << " years" << endl;
    }
};

int main() {
    // إنشاء object مباشرة مع القيم
    Student s1("Ahmed", 20);   // Constructor يشتغل تلقائياً!
    Student s2("Sara", 19);
    
    s1.display();
    s2.display();
    
    return 0;
}`,
          language: 'cpp',
          lineByLine: [
            { line: 9, explanation: 'Student(string n, int a) - Constructor. ينفذ تلقائياً عند إنشاء Object.' },
            { line: 10, explanation: 'name = n; age = a; - تهيئة القيم الأولية.' },
            { line: 20, explanation: 'Student s1("Ahmed", 20) - إنشاء + تهيئة في سطر واحد!' },
          ],
        },
        commonMistake: {
          mistake: 'كتابة return type للـ Constructor',
          correction: 'Constructor لا يحتوي على return type! حتى void لا تكتب.',
          example: 'void Student() {  // ❌ خطأ!\n    ...\n}\n\nStudent() {  // ✅ صح!\n    ...\n}',
        },
      },
      {
        heading: 'Constructor Overloading',
        content: 'نقدر نكتب أكثر من Constructor بنفس الاسم (Overloading):',
        code: {
          code: `class Point {
public:
    int x, y;
    
    // Default Constructor
    Point() {
        x = 0;
        y = 0;
    }
    
    // Parameterized Constructor
    Point(int a, int b) {
        x = a;
        y = b;
    }
    
    // Copy Constructor
    Point(const Point &p) {
        x = p.x;
        y = p.y;
    }
    
    void display() {
        cout << "(" << x << ", " << y << ")" << endl;
    }
};

int main() {
    Point p1;        // Default: (0, 0)
    Point p2(3, 4);  // Parameterized: (3, 4)
    Point p3 = p2;   // Copy: (3, 4)
    
    p1.display();
    p2.display();
    p3.display();
    return 0;
}`,
          language: 'cpp',
        },
        drTip: 'الـ Default Constructor (بدون بارامترات) مهم! إذا عرفت أي Constructor، C++ يمحي الافتراضي. اكتبه صراحة إذا تحتاجه.',
        examQuestion: 'اكتب class Rectangle مع: Default Constructor (0,0)، Parameterized Constructor (w,h)، ودالة getArea().',
        homework: 'اكتب class Date يحتوي على يوم/شهر/سنة. اكتب Constructor يتحقق من صحة التاريخ.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'متى يشتغل Constructor؟',
        options: ['يدوياً', 'تلقائياً عند إنشاء Object', 'عند الحذف', 'في نهاية البرنامج'],
        correctAnswer: 1,
        explanation: 'Constructor يشتغل تلقائياً (automatically) لحظة إنشاء Object من الـ Class.',
      },
      {
        id: 'q2',
        question: 'هل Constructor يحتوي على return type؟',
        options: ['void', 'اسم الـ Class', 'لا شيء (no return type)', 'int'],
        correctAnswer: 2,
        explanation: 'Constructor فريد - لا يحتوي على أي return type، حتى void لا تكتب!',
      },
      {
        id: 'q3',
        question: 'ما هو Default Constructor؟',
        options: ['الأسرع', 'اللي بدون بارامترات', 'الأول', 'الأخير'],
        correctAnswer: 1,
        explanation: 'Default Constructor = Constructor بدون أي بارامترات. ينشئ Object بقيم افتراضية.',
      },
    ],
  },
  {
    id: 'mini-projects',
    title: 'مشاريع صغيرة',
    icon: 'Code2',
    description: 'تطبيقات عملية لكل ما تعلمناه',
    isCompleted: false,
    sections: [
      {
        heading: 'مشروع 1: آلة حاسبة متقدمة',
        content: 'نبني آلة حاسبة كاملة باستخدام الدوال:',
        code: {
          code: `#include <iostream>
using namespace std;

double add(double a, double b) { return a + b; }
double subtract(double a, double b) { return a - b; }
double multiply(double a, double b) { return a * b; }
double divide(double a, double b) {
    if (b == 0) {
        cout << "Error: Division by zero!" << endl;
        return 0;
    }
    return a / b;
}

int main() {
    double num1, num2;
    char op;
    
    cout << "Enter first number: ";
    cin >> num1;
    cout << "Enter operator (+, -, *, /): ";
    cin >> op;
    cout << "Enter second number: ";
    cin >> num2;
    
    switch(op) {
        case '+': cout << "Result: " << add(num1, num2); break;
        case '-': cout << "Result: " << subtract(num1, num2); break;
        case '*': cout << "Result: " << multiply(num1, num2); break;
        case '/': cout << "Result: " << divide(num1, num2); break;
        default:  cout << "Invalid operator!";
    }
    return 0;
}`,
          language: 'cpp',
        },
      },
      {
        heading: 'مشروع 2: نظام إدارة طلاب',
        content: 'نستخدم Class لبناء نظام طلاب بسيط:',
        code: {
          code: `#include <iostream>
using namespace std;

class Student {
    string name;
    int id;
    double marks[3];
    
public:
    Student(string n, int i) {
        name = n; id = i;
    }
    
    void enterMarks() {
        cout << "Enter 3 marks for " << name << ":" << endl;
        for (int i = 0; i < 3; i++) {
            cout << "Mark " << (i+1) << ": ";
            cin >> marks[i];
        }
    }
    
    double getAverage() {
        double sum = 0;
        for (int i = 0; i < 3; i++) sum += marks[i];
        return sum / 3.0;
    }
    
    char getGrade() {
        double avg = getAverage();
        if (avg >= 90) return 'A';
        else if (avg >= 80) return 'B';
        else if (avg >= 70) return 'C';
        else if (avg >= 60) return 'D';
        else return 'F';
    }
    
    void displayReport() {
        cout << "\n--- Report Card ---" << endl;
        cout << "Name: " << name << endl;
        cout << "ID: " << id << endl;
        cout << "Average: " << getAverage() << endl;
        cout << "Grade: " << getGrade() << endl;
    }
};

int main() {
    Student s("Ali Hassan", 12345);
    s.enterMarks();
    s.displayReport();
    return 0;
}`,
          language: 'cpp',
        },
        drTip: 'هذا المشروع يجمع: Class, Constructor, Array, Loops, if-else, و Functions. راجعوه جيداً - نموذج امتحاني كامل!',
      },
      {
        heading: 'مشروع 3: لعبة تخمين الرقم',
        content: 'لعبة بسيطة وممتعة بـ random numbers:',
        code: {
          code: `#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    srand(time(0));  // تهيئة العشوائي
    int secret = rand() % 100 + 1;  // رقم بين 1-100
    int guess, attempts = 0;
    
    cout << "Guess the number (1-100)!" << endl;
    
    do {
        cout << "Your guess: ";
        cin >> guess;
        attempts++;
        
        if (guess > secret)
            cout << "Too high! Try lower." << endl;
        else if (guess < secret)
            cout << "Too low! Try higher." << endl;
        else
            cout << "Correct! You won in " << attempts << " attempts!" << endl;
            
    } while (guess != secret);
    
    return 0;
}`,
          language: 'cpp',
        },
        homework: 'طوّر المشروع 3: اضف نظام نقاط، مستويات صعوبة، وحد أقصى للمحاولات.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'ما الهدف من srand(time(0))؟',
        options: ['لطباعة الوقت', 'لتهيئة الأرقام العشوائية', 'لإبطاء البرنامج', 'لا شيء مهم'],
        correctAnswer: 1,
        explanation: 'srand(time(0)) تهيء مولد الأرقام العشوائية بالوقت الحالي لنتائج مختلفة كل مرة.',
      },
      {
        id: 'q2',
        question: 'ما ناتج rand() % 100 + 1؟',
        options: ['رقم بين 0-100', 'رقم بين 1-100', 'رقم بين 0-99', 'رقم بين 1-99'],
        correctAnswer: 1,
        explanation: 'rand() % 100 يعطي 0-99. +1 يجعله 1-100.',
      },
    ],
  },
];

export const getLessonById = (id: string): Lesson | undefined => {
  return lessons.find(lesson => lesson.id === id);
};

export const getAllLessonIds = (): string[] => {
  return lessons.map(lesson => lesson.id);
};

export const getTotalLessons = (): number => lessons.length;
