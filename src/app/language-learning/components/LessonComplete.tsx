'use client';

import { LessonProgress } from '../types';
import { Award, Star, Crosshair, ArrowUp } from 'lucide-react';

interface LessonCompleteProps {
  progress: LessonProgress;
  earnedXP: number;
  onContinue: () => void;
}

export function LessonComplete({ progress, earnedXP, onContinue }: LessonCompleteProps) {
  const totalQuestions = progress.correctAnswers + progress.wrongAnswers;
  const accuracy = Math.round((progress.correctAnswers / totalQuestions) * 100);
  const timeSpent = Math.round((Date.now() - progress.startTime) / 1000 / 60);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#58CC02]/20 to-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        {/* Trophy Animation */}
        <div className="text-center mb-8">
          <div className="inline-block animate-bounce">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl">
              <Award className="w-12 h-12 sm:w-14 sm:h-14 text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-6 mb-2">
            Lição Completa!
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Parabéns! Você concluiu mais uma lição.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* XP Earned */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-[#58CC02]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-[#58CC02]/10 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-[#58CC02] fill-[#58CC02]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">XP Ganho</p>
                <p className="text-2xl font-bold text-[#58CC02]">+{earnedXP}</p>
              </div>
            </div>
          </div>

          {/* Accuracy */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-[#1CB0F6]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-[#1CB0F6]/10 rounded-xl flex items-center justify-center">
                <Crosshair className="w-6 h-6 text-[#1CB0F6]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Precisão</p>
                <p className="text-2xl font-bold text-[#1CB0F6]">{accuracy}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Resumo da Lição</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Respostas Corretas</span>
              <span className="font-bold text-[#58CC02]">{progress.correctAnswers}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Respostas Erradas</span>
              <span className="font-bold text-red-500">{progress.wrongAnswers}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Total de Questões</span>
              <span className="font-bold text-gray-900">{totalQuestions}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Tempo Gasto</span>
              <span className="font-bold text-gray-900">{timeSpent} min</span>
            </div>
          </div>

          {/* Accuracy Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Desempenho</span>
              <span className="text-sm font-bold text-gray-900">{accuracy}%</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-1000 rounded-full ${
                  accuracy >= 80 ? 'bg-[#58CC02]' : accuracy >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${accuracy}%` }}
              />
            </div>
          </div>
        </div>

        {/* Motivational Message */}
        {accuracy >= 80 && (
          <div className="bg-gradient-to-r from-[#58CC02]/10 to-[#1CB0F6]/10 rounded-2xl p-6 mb-6 border-2 border-[#58CC02]">
            <div className="flex items-start gap-3">
              <ArrowUp className="w-6 h-6 text-[#58CC02] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Excelente trabalho!</h4>
                <p className="text-sm text-gray-600">
                  Você teve um desempenho excepcional nesta lição. Continue assim!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Continue Button */}
        <button
          onClick={onContinue}
          className="w-full py-4 bg-gradient-to-r from-[#58CC02] to-[#3FAF00] text-white rounded-xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Continuar
        </button>
      </div>
    </div>
  );
}
