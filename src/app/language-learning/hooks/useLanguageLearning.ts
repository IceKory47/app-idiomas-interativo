'use client';

import { useState, useEffect } from 'react';
import { UserProgress, Lesson, LessonProgress } from '../types';
import { getLessonsForLanguage } from '../data/lessons';

const STORAGE_KEY = 'duolingo-clone-progress';

const defaultProgress: UserProgress = {
  currentLanguage: 'es',
  totalXP: 0,
  streak: 0,
  level: 1,
  completedLessons: [],
  lastStudyDate: new Date().toISOString().split('T')[0],
  hearts: 5,
  gems: 0,
};

export function useLanguageLearning() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [lessonProgress, setLessonProgress] = useState<LessonProgress | null>(null);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProgress(parsed);
        loadLessons(parsed.currentLanguage, parsed.completedLessons);
      } catch (error) {
        console.error('Error loading progress:', error);
      }
    } else {
      loadLessons(defaultProgress.currentLanguage, []);
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // Update streak
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const lastStudy = progress.lastStudyDate;
    
    if (lastStudy !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      
      if (lastStudy === yesterdayStr) {
        // Continue streak
        setProgress(prev => ({ ...prev, streak: prev.streak + 1, lastStudyDate: today }));
      } else if (lastStudy < yesterdayStr) {
        // Reset streak
        setProgress(prev => ({ ...prev, streak: 1, lastStudyDate: today }));
      }
    }
  }, [progress.lastStudyDate]);

  const loadLessons = (languageCode: string, completedLessons: string[]) => {
    const allLessons = getLessonsForLanguage(languageCode);
    const updatedLessons = allLessons.map(lesson => ({
      ...lesson,
      completed: completedLessons.includes(lesson.id),
    }));
    setLessons(updatedLessons);
  };

  const changeLanguage = (languageCode: string) => {
    setProgress(prev => ({ ...prev, currentLanguage: languageCode }));
    loadLessons(languageCode, progress.completedLessons);
    setCurrentLesson(null);
  };

  const startLesson = (lessonId: string) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
      setCurrentLesson(lesson);
      setLessonProgress({
        lessonId,
        currentExerciseIndex: 0,
        correctAnswers: 0,
        wrongAnswers: 0,
        startTime: Date.now(),
      });
    }
  };

  const submitAnswer = (answer: string, isCorrect: boolean) => {
    if (!lessonProgress || !currentLesson) return;

    const newProgress = {
      ...lessonProgress,
      correctAnswers: isCorrect ? lessonProgress.correctAnswers + 1 : lessonProgress.correctAnswers,
      wrongAnswers: !isCorrect ? lessonProgress.wrongAnswers + 1 : lessonProgress.wrongAnswers,
    };

    if (!isCorrect) {
      // Lose a heart
      setProgress(prev => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
    }

    setLessonProgress(newProgress);
  };

  const nextExercise = () => {
    if (!lessonProgress || !currentLesson) return;

    const nextIndex = lessonProgress.currentExerciseIndex + 1;

    if (nextIndex >= currentLesson.exercises.length) {
      // Lesson completed
      completeLesson();
    } else {
      setLessonProgress({
        ...lessonProgress,
        currentExerciseIndex: nextIndex,
      });
    }
  };

  const completeLesson = () => {
    if (!currentLesson || !lessonProgress) return;

    const earnedXP = currentLesson.xp;
    const accuracy = lessonProgress.correctAnswers / (lessonProgress.correctAnswers + lessonProgress.wrongAnswers);
    const bonusXP = accuracy >= 0.8 ? 5 : 0;
    const totalXP = earnedXP + bonusXP;

    setProgress(prev => {
      const newTotalXP = prev.totalXP + totalXP;
      const newLevel = Math.floor(newTotalXP / 100) + 1;
      
      return {
        ...prev,
        totalXP: newTotalXP,
        level: newLevel,
        completedLessons: [...new Set([...prev.completedLessons, currentLesson.id])],
        gems: prev.gems + Math.floor(totalXP / 5),
      };
    });

    // Update lessons
    setLessons(prev => prev.map(lesson => 
      lesson.id === currentLesson.id ? { ...lesson, completed: true } : lesson
    ));

    setCurrentLesson(null);
    setLessonProgress(null);
  };

  const exitLesson = () => {
    setCurrentLesson(null);
    setLessonProgress(null);
  };

  const refillHearts = () => {
    if (progress.gems >= 10) {
      setProgress(prev => ({
        ...prev,
        hearts: 5,
        gems: prev.gems - 10,
      }));
    }
  };

  return {
    progress,
    lessons,
    currentLesson,
    lessonProgress,
    changeLanguage,
    startLesson,
    submitAnswer,
    nextExercise,
    exitLesson,
    refillHearts,
  };
}
