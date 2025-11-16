'use client';

import { useState } from 'react';
import { useLanguageLearning } from './language-learning/hooks/useLanguageLearning';
import { availableLanguages } from './language-learning/data/lessons';
import { Header } from './language-learning/components/Header';
import { LanguageSelector } from './language-learning/components/LanguageSelector';
import { LessonCard } from './language-learning/components/LessonCard';
import { ExerciseView } from './language-learning/components/ExerciseView';
import { LessonComplete } from './language-learning/components/LessonComplete';
import { Book, Globe, ArrowLeft } from 'lucide-react';

export default function Home() {
  const {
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
  } = useLanguageLearning();

  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [showLessonComplete, setShowLessonComplete] = useState(false);

  const currentLanguage = availableLanguages.find(
    (lang) => lang.code === progress.currentLanguage
  );

  const handleStartLesson = (lessonId: string) => {
    startLesson(lessonId);
  };

  const handleSubmitAnswer = (answer: string, isCorrect: boolean) => {
    submitAnswer(answer, isCorrect);
  };

  const handleNextExercise = () => {
    if (!currentLesson || !lessonProgress) return;

    const nextIndex = lessonProgress.currentExerciseIndex + 1;
    
    if (nextIndex >= currentLesson.exercises.length) {
      setShowLessonComplete(true);
    } else {
      nextExercise();
    }
  };

  const handleContinueAfterLesson = () => {
    setShowLessonComplete(false);
    exitLesson();
  };

  const handleChangeLanguage = (code: string) => {
    changeLanguage(code);
    setShowLanguageSelector(false);
  };

  // Lesson Complete View
  if (showLessonComplete && currentLesson && lessonProgress) {
    const accuracy = lessonProgress.correctAnswers / (lessonProgress.correctAnswers + lessonProgress.wrongAnswers);
    const earnedXP = currentLesson.xp + (accuracy >= 0.8 ? 5 : 0);

    return (
      <LessonComplete
        progress={lessonProgress}
        earnedXP={earnedXP}
        onContinue={handleContinueAfterLesson}
      />
    );
  }

  // Exercise View
  if (currentLesson && lessonProgress) {
    const currentExercise = currentLesson.exercises[lessonProgress.currentExerciseIndex];

    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="p-4 border-b border-gray-200">
            <button
              onClick={exitLesson}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Sair</span>
            </button>
          </div>
          
          <ExerciseView
            exercise={currentExercise}
            progress={lessonProgress}
            totalExercises={currentLesson.exercises.length}
            onSubmit={handleSubmitAnswer}
            onNext={handleNextExercise}
          />
        </div>
      </div>
    );
  }

  // Main Dashboard View
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header progress={progress} onRefillHearts={refillHearts} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {showLanguageSelector ? (
          <div>
            <button
              onClick={() => setShowLanguageSelector(false)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </button>
            
            <LanguageSelector
              languages={availableLanguages}
              selectedLanguage={progress.currentLanguage}
              onSelectLanguage={handleChangeLanguage}
            />
          </div>
        ) : (
          <>
            {/* Current Language Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="text-4xl sm:text-5xl">{currentLanguage?.flag}</div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {currentLanguage?.name}
                  </h1>
                  <p className="text-sm sm:text-base text-gray-600">
                    {currentLanguage?.nativeName}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowLanguageSelector(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-xl hover:border-[#1CB0F6] hover:bg-[#1CB0F6]/5 transition-all duration-300"
              >
                <Globe className="w-5 h-5 text-gray-600" />
                <span className="hidden sm:inline font-medium text-gray-700">Trocar idioma</span>
              </button>
            </div>

            {/* Welcome Message */}
            {lessons.filter(l => l.completed).length === 0 && (
              <div className="bg-gradient-to-r from-[#1CB0F6]/10 to-[#58CC02]/10 rounded-2xl p-6 sm:p-8 mb-8 border-2 border-[#1CB0F6]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1CB0F6] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Book className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                      Bem-vindo ao LinguaLearn!
                    </h2>
                    <p className="text-sm sm:text-base text-gray-700 mb-4">
                      Comece sua jornada de aprendizado hoje. Escolha uma lição abaixo e pratique todos os dias para manter sua sequência!
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#58CC02] rounded-full"></div>
                        <span className="text-gray-600">Ganhe XP completando lições</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-600">Mantenha sua sequência diária</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-600">Colete gemas e recompensas</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Lessons Grid */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
                Suas Lições
              </h2>
              
              {lessons.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Book className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600">
                    Nenhuma lição disponível para este idioma ainda.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {lessons.map((lesson) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      onStart={handleStartLesson}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Progress Summary */}
            {lessons.filter(l => l.completed).length > 0 && (
              <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Seu Progresso</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-[#58CC02]">
                      {lessons.filter(l => l.completed).length}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">Lições Completas</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-[#1CB0F6]">
                      {progress.totalXP}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">Total de XP</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-orange-500">
                      {progress.streak}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">Dias de Sequência</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-purple-500">
                      {progress.level}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">Nível Atual</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
