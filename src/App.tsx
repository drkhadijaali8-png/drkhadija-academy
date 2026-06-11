import { useState, useCallback, useMemo } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import Sidebar from '@/components/Sidebar';
import ProgressBar from '@/components/ProgressBar';
import DarkModeToggle from '@/components/DarkModeToggle';
import SearchBar from '@/components/SearchBar';
import LoginModal from '@/components/LoginModal';
import HeroSection from '@/sections/HeroSection';
import AboutSection from '@/sections/AboutSection';
import LessonSection from '@/sections/LessonSection';
import ExamsSection from '@/sections/ExamsSection';
import NotesSection from '@/sections/NotesSection';
import ContactSection from '@/sections/ContactSection';
import { lessons } from '@/data/lessons';
import { Separator } from '@/components/ui/separator';

function AppContent() {
  const { state, dispatch } = useApp();
  const [activeSection, setActiveSection] = useState('hero');

  const handleNavigate = useCallback((id: string) => {
    setActiveSection(id);
    dispatch({ type: 'SET_ACTIVE_SECTION', payload: id });

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [dispatch]);

  const filteredLessons = useMemo(() => {
    if (!state.searchQuery.trim()) return lessons;
    const query = state.searchQuery.toLowerCase();
    return lessons.filter(l =>
      l.title.toLowerCase().includes(query) ||
      l.description.toLowerCase().includes(query)
    );
  }, [state.searchQuery]);

  const activeLesson = lessons.find(l => l.id === activeSection);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      {/* Top Progress Bar */}
      <ProgressBar />

      {/* Sidebar */}
      <Sidebar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Content */}
      <div className="lg:mr-[260px] min-h-screen pt-10">
        {/* Header */}
        <header className="sticky top-10 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 px-4 py-3">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            <div className="flex items-center gap-2">
              {/* Breadcrumb */}
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {activeSection === 'hero' && 'الرئيسية'}
                {activeSection === 'about' && 'عن الدكتورة'}
                {activeLesson && activeLesson.title}
                {activeSection === 'exams' && 'الامتحانات'}
                {activeSection === 'notes' && 'ملاحظاتي'}
                {activeSection === 'contact' && 'تواصل معي'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <SearchBar />
              <DarkModeToggle />
              <LoginModal />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="max-w-5xl mx-auto">
          {/* Hero */}
          {(activeSection === 'hero' || !activeLesson) && (
            <>
              <HeroSection onStart={() => handleNavigate('about')} />
              <Separator />
              <AboutSection />
              <Separator />
            </>
          )}

          {/* Search Results or Lessons */}
          {state.searchQuery ? (
            <div className="py-8 px-4">
              <h2 className="font-heading text-2xl font-bold mb-6">
                نتائج البحث: "{state.searchQuery}"
              </h2>
              {filteredLessons.length === 0 ? (
                <p className="text-slate-500 text-center py-8">لا توجد نتائج</p>
              ) : (
                filteredLessons.map(lesson => (
                  <div key={lesson.id} className="mb-8">
                    <LessonSection lesson={lesson} />
                    <Separator />
                  </div>
                ))
              )}
            </div>
          ) : (
            <>
              {/* Active Lesson */}
              {activeLesson && (
                <>
                  <LessonSection lesson={activeLesson} />
                  <Separator />
                </>
              )}

              {/* All lessons (when viewing home) */}
              {(activeSection === 'hero' || activeSection === 'about') && !activeLesson && (
                <>
                  {lessons.map(lesson => (
                    <div key={lesson.id}>
                      <LessonSection lesson={lesson} />
                      <Separator />
                    </div>
                  ))}
                </>
              )}

              {/* Special Sections */}
              {activeSection === 'exams' && <><ExamsSection /><Separator /></>}
              {activeSection === 'notes' && <><NotesSection /><Separator /></>}
              {activeSection === 'contact' && <ContactSection />}

              {/* If on a lesson, still show footer sections */}
              {activeLesson && <ContactSection />}
              {(activeSection === 'exams' || activeSection === 'notes') && <ContactSection />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
