import { useState, useCallback } from 'react';
import {
  BookOpen, Terminal, Variable, Database, Monitor,
  GitBranch, ToggleRight, Repeat, List, Grid3x3,
  Minus, FunctionSquare, Box, Hammer, Code2,
  Award, StickyNote, Phone, ChevronLeft, ChevronRight,
  GraduationCap, CheckCircle2, Circle
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useApp } from '@/context/AppContext';
import { lessons } from '@/data/lessons';

const iconMap: Record<string, React.ReactNode> = {
  Terminal: <Terminal className="h-4 w-4" />,
  Variable: <Variable className="h-4 w-4" />,
  Database: <Database className="h-4 w-4" />,
  Monitor: <Monitor className="h-4 w-4" />,
  GitBranch: <GitBranch className="h-4 w-4" />,
  ToggleRight: <ToggleRight className="h-4 w-4" />,
  Repeat: <Repeat className="h-4 w-4" />,
  List: <List className="h-4 w-4" />,
  Grid3x3: <Grid3x3 className="h-4 w-4" />,
  Minus: <Minus className="h-4 w-4" />,
  MinusDiagonal: <Minus className="h-4 w-4 rotate-45" />,
  FunctionSquare: <FunctionSquare className="h-4 w-4" />,
  Box: <Box className="h-4 w-4" />,
  Hammer: <Hammer className="h-4 w-4" />,
  Code2: <Code2 className="h-4 w-4" />,
};

const extraNavItems = [
  { id: 'hero', title: 'الرئيسية', icon: <GraduationCap className="h-4 w-4" /> },
  { id: 'about', title: 'عن الدكتورة', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'exams', title: 'الامتحانات', icon: <Award className="h-4 w-4" /> },
  { id: 'notes', title: 'ملاحظاتي', icon: <StickyNote className="h-4 w-4" /> },
  { id: 'contact', title: 'تواصل معي', icon: <Phone className="h-4 w-4" /> },
];

interface SidebarProps {
  onNavigate: (id: string) => void;
  activeSection: string;
}

function SidebarContent({ onNavigate, activeSection }: SidebarProps) {
  const { state } = useApp();

  const handleNav = useCallback((id: string) => {
    onNavigate(id);
  }, [onNavigate]);

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h1 className="font-heading font-bold text-lg text-slate-800 dark:text-slate-100 leading-tight">
          تعلّم C++
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          مع الدكتورة خديجة
        </p>
      </div>

      <ScrollArea className="flex-1 px-3 py-2">
        {/* Extra Navigation */}
        <div className="space-y-0.5 mb-4">
          {extraNavItems.slice(0, 2).map(item => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-right ${
                activeSection === item.id
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="text-slate-400">{item.icon}</span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        {/* Lessons */}
        <div className="mb-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            الدروس
          </h3>
          <div className="space-y-0.5">
            {lessons.map((lesson, idx) => {
              const isActive = activeSection === lesson.id;
              const isCompleted = state.lessonProgress[lesson.id];

              return (
                <button
                  key={lesson.id}
                  onClick={() => handleNav(lesson.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-right ${
                    isActive
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className={isCompleted ? 'text-green-500' : 'text-slate-400'}>
                    {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : (iconMap[lesson.icon] || <Circle className="h-4 w-4" />)}
                  </span>
                  <span className="flex-1 truncate">{idx + 1}. {lesson.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Other Pages */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            أخرى
          </h3>
          <div className="space-y-0.5">
            {extraNavItems.slice(2).map(item => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-right ${
                  activeSection === item.id
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="text-slate-400">{item.icon}</span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

export default function Sidebar({ onNavigate, activeSection }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile: Sheet */}
      <div className="lg:hidden fixed bottom-4 left-4 z-40">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="default"
              size="icon"
              className="rounded-full shadow-lg bg-blue-600 hover:bg-blue-700 w-12 h-12"
            >
              <BookOpen className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] p-0">
            <SidebarContent onNavigate={(id) => { onNavigate(id); setMobileOpen(false); }} activeSection={activeSection} />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop: Fixed Sidebar */}
      <aside
        className={`hidden lg:flex fixed top-0 right-0 h-screen bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-700 z-30 transition-all duration-300 flex-col ${
          collapsed ? 'w-16' : 'w-[260px]'
        }`}
      >
        {!collapsed ? (
          <>
            <SidebarContent onNavigate={onNavigate} activeSection={activeSection} />
            <button
              onClick={() => setCollapsed(true)}
              className="absolute top-2 left-2 p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center py-4 space-y-4">
            <GraduationCap className="h-6 w-6 text-blue-600" />
            <button
              onClick={() => setCollapsed(false)}
              className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="space-y-2">
              {lessons.map(lesson => (
                <button
                  key={lesson.id}
                  onClick={() => onNavigate(lesson.id)}
                  title={lesson.title}
                  className={`p-2 rounded-lg transition-colors ${
                    activeSection === lesson.id
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
                      : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {iconMap[lesson.icon] || <Circle className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
