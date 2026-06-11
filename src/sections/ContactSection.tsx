import { useState } from 'react';
import { Send, Mail, MapPin, Phone, Heart, GraduationCap, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-8 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-heading text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            تواصل معي
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            عندك سؤال أو استفسار؟ أنا هنا لمساعدتك!
          </p>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">البريد الإلكتروني</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">dr.khadija@university.edu.iq</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">الموقع</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">قسم علوم الحاسوب - الجامعة العراقية</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">ساعات الاستشارة</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">الأحد - الخميس: 10:00 ص - 2:00 م</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Encouragement Card */}
            <Card className="border-0 shadow-md bg-blue-50 dark:bg-blue-950/20">
              <CardContent className="p-6">
                <GraduationCap className="h-8 w-8 text-blue-500 mb-3" />
                <h4 className="font-heading font-bold text-blue-800 dark:text-blue-300 mb-2">
                  رسالة للطلاب
                </h4>
                <p className="text-blue-700 dark:text-blue-400 text-sm leading-relaxed">
                  "لا تستسلموا أبداً. البرمجة مهارة تُكتسب بالممارسة. كلما واجهتم صعوبة، تذكروا أن كل مبرمج محترف مر بنفس الطريق. أنا فخورة بكم!"
                </p>
                <p className="text-blue-600 dark:text-blue-500 text-xs mt-3 font-medium">
                  - د. خديجة علي جعفر
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-green-700 dark:text-green-400 mb-2">
                    شكراً لرسالتك!
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    سأرد عليك في أقرب وقت ممكن. واصل التعلم!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">الاسم</Label>
                    <Input
                      id="contact-name"
                      placeholder="اكتب اسمك"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="text-right"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-email">البريد الإلكتروني</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="text-left"
                      dir="ltr"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-message">الرسالة</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="اكتب رسالتك هنا..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="min-h-[120px] text-right resize-none"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 gap-2">
                    <Send className="h-4 w-4" />
                    إرسال الرسالة
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700 text-center">
          <div className="flex justify-center mb-4">
            <GraduationCap className="h-8 w-8 text-blue-500" />
          </div>
          <p className="text-slate-600 dark:text-slate-400 font-heading font-bold mb-1">
            تعلّم C++ مع الدكتورة خديجة
          </p>
          <p className="text-slate-500 dark:text-slate-500 text-sm mb-4">
            دورة شاملة للمبتدئين في البرمجة
          </p>
          <div className="flex justify-center gap-4 text-slate-400">
            <Mail className="h-5 w-5 hover:text-blue-500 cursor-pointer transition-colors" />
            <Github className="h-5 w-5 hover:text-slate-600 cursor-pointer transition-colors" />
          </div>
          <p className="text-xs text-slate-400 mt-6">
            © 2025 Dr. Khadija Ali Jaafar. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
