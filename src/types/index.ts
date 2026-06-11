export interface Lesson {
  id: string;
  title: string;
  icon: string;
  description: string;
  sections: LessonSection[];
  quiz: QuizQuestion[];
  isCompleted: boolean;
}

export interface LessonSection {
  heading: string;
  content: string;
  code?: CodeExample;
  analogy?: string;
  drTip?: string;
  commonMistake?: CommonMistake;
  examQuestion?: string;
  homework?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface CodeExample {
  code: string;
  language: string;
  explanation?: string;
  lineByLine?: LineExplanation[];
}

export interface LineExplanation {
  line: number;
  explanation: string;
}

export interface CommonMistake {
  mistake: string;
  correction: string;
  example?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface AppState {
  isDarkMode: boolean;
  activeSection: string;
  sidebarOpen: boolean;
  lessonProgress: Record<string, boolean>;
  quizResults: Record<string, { selected: number; correct: boolean }>;
  studentNotes: Record<string, string>;
  studentName: string | null;
  isLoggedIn: boolean;
  searchQuery: string;
}

export type AppAction =
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_ACTIVE_SECTION'; payload: string }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'COMPLETE_LESSON'; payload: string }
  | { type: 'SAVE_QUIZ_RESULT'; payload: { lessonId: string; questionId: string; selected: number; correct: boolean } }
  | { type: 'SAVE_NOTE'; payload: { lessonId: string; note: string } }
  | { type: 'LOGIN'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'HYDRATE'; payload: Partial<AppState> };
