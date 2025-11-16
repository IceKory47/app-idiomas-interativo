import { Lesson, Language } from '../types';

export const availableLanguages: Language[] = [
  { code: 'es', name: 'Espanhol', flag: '🇪🇸', nativeName: 'Español' },
  { code: 'en', name: 'Inglês', flag: '🇺🇸', nativeName: 'English' },
  { code: 'fr', name: 'Francês', flag: '🇫🇷', nativeName: 'Français' },
  { code: 'de', name: 'Alemão', flag: '🇩🇪', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹', nativeName: 'Italiano' },
  { code: 'ja', name: 'Japonês', flag: '🇯🇵', nativeName: '日本語' },
];

export const spanishLessons: Lesson[] = [
  {
    id: 'es-1',
    title: 'Saudações Básicas',
    description: 'Aprenda a cumprimentar em espanhol',
    level: 1,
    xp: 10,
    isLocked: false,
    completed: false,
    exercises: [
      {
        id: 'es-1-1',
        type: 'translate',
        question: 'Como se diz "Olá" em espanhol?',
        options: ['Hola', 'Adiós', 'Gracias', 'Por favor'],
        correctAnswer: 'Hola',
        hint: 'É uma palavra muito comum!'
      },
      {
        id: 'es-1-2',
        type: 'select',
        question: 'Selecione a tradução correta de "Bom dia"',
        options: ['Buenos días', 'Buenas noches', 'Buenas tardes', 'Hasta luego'],
        correctAnswer: 'Buenos días',
      },
      {
        id: 'es-1-3',
        type: 'translate',
        question: 'Traduza: "Como você está?"',
        options: ['¿Cómo estás?', '¿Qué tal?', '¿Cómo te llamas?', '¿Dónde estás?'],
        correctAnswer: '¿Cómo estás?',
      },
      {
        id: 'es-1-4',
        type: 'select',
        question: 'O que significa "Gracias"?',
        options: ['Obrigado', 'Por favor', 'Desculpe', 'De nada'],
        correctAnswer: 'Obrigado',
      },
      {
        id: 'es-1-5',
        type: 'translate',
        question: 'Como se diz "Tchau" em espanhol?',
        options: ['Adiós', 'Hola', 'Sí', 'No'],
        correctAnswer: 'Adiós',
      },
    ],
  },
  {
    id: 'es-2',
    title: 'Números 1-10',
    description: 'Aprenda a contar em espanhol',
    level: 1,
    xp: 15,
    isLocked: false,
    completed: false,
    exercises: [
      {
        id: 'es-2-1',
        type: 'select',
        question: 'Qual é o número "uno"?',
        options: ['1', '2', '3', '4'],
        correctAnswer: '1',
      },
      {
        id: 'es-2-2',
        type: 'translate',
        question: 'Como se diz "5" em espanhol?',
        options: ['cinco', 'cuatro', 'seis', 'siete'],
        correctAnswer: 'cinco',
      },
      {
        id: 'es-2-3',
        type: 'select',
        question: 'O que significa "diez"?',
        options: ['10', '9', '8', '7'],
        correctAnswer: '10',
      },
      {
        id: 'es-2-4',
        type: 'translate',
        question: 'Traduza: "três"',
        options: ['tres', 'dos', 'cuatro', 'cinco'],
        correctAnswer: 'tres',
      },
    ],
  },
  {
    id: 'es-3',
    title: 'Cores',
    description: 'Aprenda as cores em espanhol',
    level: 2,
    xp: 15,
    isLocked: false,
    completed: false,
    exercises: [
      {
        id: 'es-3-1',
        type: 'translate',
        question: 'Como se diz "vermelho" em espanhol?',
        options: ['rojo', 'azul', 'verde', 'amarillo'],
        correctAnswer: 'rojo',
      },
      {
        id: 'es-3-2',
        type: 'select',
        question: 'O que significa "azul"?',
        options: ['azul', 'vermelho', 'verde', 'amarelo'],
        correctAnswer: 'azul',
      },
      {
        id: 'es-3-3',
        type: 'translate',
        question: 'Traduza: "amarelo"',
        options: ['amarillo', 'negro', 'blanco', 'rosa'],
        correctAnswer: 'amarillo',
      },
    ],
  },
  {
    id: 'es-4',
    title: 'Família',
    description: 'Vocabulário sobre família',
    level: 2,
    xp: 20,
    isLocked: false,
    completed: false,
    exercises: [
      {
        id: 'es-4-1',
        type: 'translate',
        question: 'Como se diz "mãe" em espanhol?',
        options: ['madre', 'padre', 'hermano', 'hermana'],
        correctAnswer: 'madre',
      },
      {
        id: 'es-4-2',
        type: 'select',
        question: 'O que significa "padre"?',
        options: ['pai', 'mãe', 'irmão', 'irmã'],
        correctAnswer: 'pai',
      },
      {
        id: 'es-4-3',
        type: 'translate',
        question: 'Traduza: "irmão"',
        options: ['hermano', 'hermana', 'hijo', 'hija'],
        correctAnswer: 'hermano',
      },
    ],
  },
];

export const englishLessons: Lesson[] = [
  {
    id: 'en-1',
    title: 'Basic Greetings',
    description: 'Learn how to greet in English',
    level: 1,
    xp: 10,
    isLocked: false,
    completed: false,
    exercises: [
      {
        id: 'en-1-1',
        type: 'translate',
        question: 'Como se diz "Olá" em inglês?',
        options: ['Hello', 'Goodbye', 'Thanks', 'Please'],
        correctAnswer: 'Hello',
      },
      {
        id: 'en-1-2',
        type: 'select',
        question: 'O que significa "Good morning"?',
        options: ['Bom dia', 'Boa noite', 'Boa tarde', 'Até logo'],
        correctAnswer: 'Bom dia',
      },
      {
        id: 'en-1-3',
        type: 'translate',
        question: 'Traduza: "Como você está?"',
        options: ['How are you?', 'What\'s up?', 'What\'s your name?', 'Where are you?'],
        correctAnswer: 'How are you?',
      },
    ],
  },
  {
    id: 'en-2',
    title: 'Numbers 1-10',
    description: 'Learn to count in English',
    level: 1,
    xp: 15,
    isLocked: false,
    completed: false,
    exercises: [
      {
        id: 'en-2-1',
        type: 'select',
        question: 'Qual é o número "one"?',
        options: ['1', '2', '3', '4'],
        correctAnswer: '1',
      },
      {
        id: 'en-2-2',
        type: 'translate',
        question: 'Como se diz "5" em inglês?',
        options: ['five', 'four', 'six', 'seven'],
        correctAnswer: 'five',
      },
    ],
  },
];

export const getLessonsForLanguage = (languageCode: string): Lesson[] => {
  switch (languageCode) {
    case 'es':
      return spanishLessons;
    case 'en':
      return englishLessons;
    default:
      return spanishLessons;
  }
};
