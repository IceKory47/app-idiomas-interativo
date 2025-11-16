'use client';

import { useState } from 'react';
import { Exercise, LessonProgress } from '../types';
import { Volume2, HelpCircle, CheckCircle, XCircle } from 'lucide-react';

interface ExerciseViewProps {
  exercise: Exercise;
  progress: LessonProgress;
  totalExercises: number;
  onSubmit: (answer: string, isCorrect: boolean) => void;
  onNext: () => void;
}

export function ExerciseView({ exercise, progress, totalExercises, onSubmit, onNext }: ExerciseViewProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    const correct = selectedAnswer === exercise.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
    onSubmit(selectedAnswer, correct);
  };

  const handleNext = () => {
    setSelectedAnswer('');
    setShowResult(false);
    setIsCorrect(false);
    setShowHint(false);
    onNext();
  };

  const progressPercentage = ((progress.currentExerciseIndex + 1) / totalExercises) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1CB0F6]/10 to-white flex flex-col">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-3 sm:h-4">
        <div
          className="h-full bg-gradient-to-r from-[#58CC02] to-[#3FAF00] transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Exercise Content */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-2xl">
          {/* Exercise Counter */}
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-sm sm:text-base font-medium text-gray-600">
              Exercício {progress.currentExerciseIndex + 1} de {totalExercises}
            </span>
          </div>

          {/* Question */}
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex-1">
                {exercise.question}
              </h2>
              
              {exercise.audioUrl && (
                <button className="ml-4 p-3 bg-[#1CB0F6] rounded-full hover:bg-[#1899D6] transition-colors">
                  <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </button>
              )}
            </div>

            {/* Hint Button */}
            {exercise.hint && !showResult && (
              <button
                onClick={() => setShowHint(!showHint)}
                className="flex items-center gap-2 text-sm text-[#1CB0F6] hover:text-[#1899D6] mb-4 transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
                {showHint ? 'Esconder dica' : 'Ver dica'}
              </button>
            )}

            {showHint && exercise.hint && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded">
                <p className="text-sm text-yellow-800">{exercise.hint}</p>
              </div>
            )}

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {exercise.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showResult && setSelectedAnswer(option)}
                  disabled={showResult}
                  className={`
                    p-4 sm:p-5 rounded-xl border-2 font-medium text-base sm:text-lg transition-all duration-300
                    ${showResult
                      ? option === exercise.correctAnswer
                        ? 'border-[#58CC02] bg-[#58CC02]/10 text-[#58CC02]'
                        : option === selectedAnswer
                        ? 'border-red-500 bg-red-50 text-red-600'
                        : 'border-gray-200 bg-gray-50 text-gray-400'
                      : selectedAnswer === option
                      ? 'border-[#1CB0F6] bg-[#1CB0F6]/10 text-[#1CB0F6] scale-105'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-[#1CB0F6] hover:bg-[#1CB0F6]/5 hover:scale-105'
                    }
                  `}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Result Feedback */}
          {showResult && (
            <div
              className={`
                rounded-2xl p-6 mb-6 flex items-center gap-4 animate-in slide-in-from-bottom-4
                ${isCorrect
                  ? 'bg-[#58CC02]/10 border-2 border-[#58CC02]'
                  : 'bg-red-50 border-2 border-red-500'
                }
              `}
            >
              {isCorrect ? (
                <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-[#58CC02] flex-shrink-0" />
              ) : (
                <XCircle className="w-8 h-8 sm:w-10 sm:h-10 text-red-500 flex-shrink-0" />
              )}
              <div className="flex-1">
                <h3 className={`text-xl sm:text-2xl font-bold mb-1 ${isCorrect ? 'text-[#58CC02]' : 'text-red-600'}`}>
                  {isCorrect ? 'Excelente!' : 'Ops! Não foi dessa vez'}
                </h3>
                <p className="text-sm sm:text-base text-gray-700">
                  {isCorrect
                    ? 'Continue assim! Você está indo muito bem.'
                    : `A resposta correta é: ${exercise.correctAnswer}`
                  }
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 sm:gap-4">
            {!showResult ? (
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="flex-1 py-4 bg-[#58CC02] text-white rounded-xl font-bold text-lg hover:bg-[#3FAF00] disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105"
              >
                Verificar
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="flex-1 py-4 bg-[#58CC02] text-white rounded-xl font-bold text-lg hover:bg-[#3FAF00] transition-all duration-300 hover:scale-105"
              >
                Continuar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
