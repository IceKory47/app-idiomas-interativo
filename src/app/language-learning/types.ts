export type ExerciseType = 'translate' | 'select' | 'speak' | 'listen' | 'match';

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  options?: string[];
  correctAnswer: string;
  audioUrl?: string;
  imageUrl?: string;
  hint?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  level: number;
  xp: number;
  exercises: Exercise[];
  isLocked: boolean;
  completed: boolean;
}

export interface Language {
  code: string;
  name: string;
  flag: string;
  nativeName: string;
}

export interface UserProgress {
  currentLanguage: string;
  totalXP: number;
  streak: number;
  level: number;
  completedLessons: string[];
  lastStudyDate: string;
  hearts: number;
  gems: number;
}

export interface LessonProgress {
  lessonId: string;
  currentExerciseIndex: number;
  correctAnswers: number;
  wrongAnswers: number;
  startTime: number;
}
