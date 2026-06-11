import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, AppAction } from '@/types';

const STORAGE_KEY = 'cpp-dr-khadija-state';

const initialState: AppState = {
  isDarkMode: false,
  activeSection: 'hero',
  sidebarOpen: false,
  lessonProgress: {},
  quizResults: {},
  studentNotes: {},
  studentName: null,
  isLoggedIn: false,
  searchQuery: '',
};

function loadState(): AppState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...initialState, ...parsed };
    }
  } catch {
    // ignore
  }
  return initialState;
}

function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'TOGGLE_DARK_MODE':
      return { ...state, isDarkMode: !state.isDarkMode };
    case 'SET_ACTIVE_SECTION':
      return { ...state, activeSection: action.payload };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'COMPLETE_LESSON': {
      const newProgress = { ...state.lessonProgress, [action.payload]: true };
      return { ...state, lessonProgress: newProgress };
    }
    case 'SAVE_QUIZ_RESULT': {
      const newResults = {
        ...state.quizResults,
        [action.payload.questionId]: {
          selected: action.payload.selected,
          correct: action.payload.correct,
        },
      };
      return { ...state, quizResults: newResults };
    }
    case 'SAVE_NOTE': {
      const newNotes = { ...state.studentNotes, [action.payload.lessonId]: action.payload.note };
      return { ...state, studentNotes: newNotes };
    }
    case 'LOGIN':
      return { ...state, studentName: action.payload, isLoggedIn: true };
    case 'LOGOUT':
      return { ...state, studentName: null, isLoggedIn: false };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };
    case 'HYDRATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState, loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    if (state.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.isDarkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
