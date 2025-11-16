'use client';

import { Lesson } from '../types';
import { Lock, CheckCircle, Star, Play } from 'lucide-react';

interface LessonCardProps {
  lesson: Lesson;
  onStart: (lessonId: string) => void;
}

export function LessonCard({ lesson, onStart }: LessonCardProps) {
  return (
    <div
      className={`
        relative p-4 sm:p-6 rounded-2xl border-2 transition-all duration-300
        ${lesson.isLocked
          ? 'border-gray-300 bg-gray-50 opacity-60 cursor-not-allowed'
          : lesson.completed
          ? 'border-[#58CC02] bg-[#58CC02]/5 hover:shadow-lg'
          : 'border-gray-200 bg-white hover:border-[#1CB0F6] hover:shadow-xl hover:scale-105'
        }
      `}
    >
      {/* Status Badge */}
      <div className="absolute top-3 right-3">
        {lesson.isLocked ? (
          <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
            <Lock className="w-4 h-4 text-white" />
          </div>
        ) : lesson.completed ? (
          <div className="w-8 h-8 bg-[#58CC02] rounded-full flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
        ) : (
          <div className="w-8 h-8 bg-[#1CB0F6] rounded-full flex items-center justify-center animate-pulse">
            <Play className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="pr-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-lg">
            Nível {lesson.level}
          </span>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-yellow-500" />
            <span className="text-xs font-bold text-gray-700">{lesson.xp} XP</span>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
          {lesson.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          {lesson.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {lesson.exercises.length} exercícios
          </span>

          <button
            onClick={() => !lesson.isLocked && onStart(lesson.id)}
            disabled={lesson.isLocked}
            className={`
              px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300
              ${lesson.isLocked
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : lesson.completed
                ? 'bg-[#58CC02] text-white hover:bg-[#3FAF00] hover:scale-105'
                : 'bg-[#1CB0F6] text-white hover:bg-[#1899D6] hover:scale-105'
              }
            `}
          >
            {lesson.completed ? 'Revisar' : 'Começar'}
          </button>
        </div>
      </div>
    </div>
  );
}
