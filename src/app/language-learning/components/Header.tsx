'use client';

import { UserProgress } from '../types';
import { Flame, Heart, Diamond, Award } from 'lucide-react';

interface HeaderProps {
  progress: UserProgress;
  onRefillHearts: () => void;
}

export function Header({ progress, onRefillHearts }: HeaderProps) {
  const xpToNextLevel = (progress.level * 100) - progress.totalXP;
  const xpProgress = ((progress.totalXP % 100) / 100) * 100;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#58CC02] to-[#3FAF00] rounded-xl flex items-center justify-center">
              <span className="text-white text-lg sm:text-xl font-bold">L</span>
            </div>
            <span className="hidden sm:block text-xl font-bold text-gray-900">LinguaLearn</span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Streak */}
            <div className="flex items-center gap-1.5 bg-orange-50 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl">
              <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
              <span className="text-sm sm:text-base font-bold text-orange-600">{progress.streak}</span>
            </div>

            {/* Hearts */}
            <button
              onClick={onRefillHearts}
              disabled={progress.gems < 10}
              className="flex items-center gap-1.5 bg-red-50 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 fill-red-500" />
              <span className="text-sm sm:text-base font-bold text-red-600">{progress.hearts}</span>
            </button>

            {/* Gems */}
            <div className="flex items-center gap-1.5 bg-blue-50 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl">
              <Diamond className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
              <span className="text-sm sm:text-base font-bold text-blue-600">{progress.gems}</span>
            </div>

            {/* Level */}
            <div className="hidden sm:flex items-center gap-1.5 bg-purple-50 px-3 py-2 rounded-xl">
              <Award className="w-5 h-5 text-purple-500" />
              <span className="text-base font-bold text-purple-600">Nível {progress.level}</span>
            </div>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mt-3 sm:mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs sm:text-sm font-medium text-gray-600">
              {progress.totalXP % 100} / 100 XP
            </span>
            <span className="text-xs sm:text-sm font-medium text-gray-600">
              Nível {progress.level}
            </span>
          </div>
          <div className="w-full h-2.5 sm:h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#58CC02] to-[#3FAF00] transition-all duration-500 rounded-full"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
