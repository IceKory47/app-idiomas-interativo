'use client';

import { Language } from '../types';
import { Check } from 'lucide-react';

interface LanguageSelectorProps {
  languages: Language[];
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
}

export function LanguageSelector({ languages, selectedLanguage, onSelectLanguage }: LanguageSelectorProps) {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          Escolha seu idioma
        </h1>
        <p className="text-base sm:text-lg text-gray-600">
          Comece sua jornada de aprendizado hoje!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {languages.map((language) => (
          <button
            key={language.code}
            onClick={() => onSelectLanguage(language.code)}
            className={`
              relative p-6 rounded-2xl border-2 transition-all duration-300
              hover:scale-105 hover:shadow-xl
              ${selectedLanguage === language.code
                ? 'border-[#58CC02] bg-[#58CC02]/10 shadow-lg'
                : 'border-gray-200 bg-white hover:border-[#58CC02]/50'
              }
            `}
          >
            {selectedLanguage === language.code && (
              <div className="absolute top-3 right-3 w-6 h-6 bg-[#58CC02] rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
            
            <div className="text-5xl mb-3">{language.flag}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {language.name}
            </h3>
            <p className="text-sm text-gray-600">{language.nativeName}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
