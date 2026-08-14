import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, UI_TRANSLATIONS } from '../data/translations';
import { ENGLISH_DISORDERS, ENGLISH_QUESTIONS, ENGLISH_SCALES } from '../data/englishData';
import { Disorder, Question, ClinicalScale } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
  isIntroOpen: boolean;
  setIsIntroOpen: (open: boolean) => void;
  getLocalizedDisorder: (disorder: Disorder) => Disorder;
  getLocalizedQuestion: (question: Question) => Question;
  getLocalizedScale: (scale: ClinicalScale) => ClinicalScale;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_STORAGE_KEY = 'jabsy_language_preference';
const INTRO_STORAGE_KEY = 'jabsy_has_seen_intro_v1';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
    return 'vi'; // Default to Vietnamese
  });

  const [isIntroOpen, setIsIntroOpen] = useState<boolean>(true);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  };

  const toggleLanguage = () => {
    const nextLang = language === 'vi' ? 'en' : 'vi';
    setLanguage(nextLang);
  };

  const handleCloseIntro = (open: boolean) => {
    setIsIntroOpen(open);
    if (!open) {
      localStorage.setItem(INTRO_STORAGE_KEY, 'true');
    }
  };

  const t = (key: string): string => {
    const dict = UI_TRANSLATIONS[language] || UI_TRANSLATIONS['vi'];
    return dict[key] || UI_TRANSLATIONS['vi'][key] || key;
  };

  // Helper to localize Disorder object
  const getLocalizedDisorder = (disorder: Disorder): Disorder => {
    if (language === 'vi') return disorder;
    const en = ENGLISH_DISORDERS[disorder.id];
    if (!en) return disorder;
    return {
      ...disorder,
      name: en.name,
      category: en.category,
      chapterName: en.chapterName,
      clinicalDescription: en.clinicalDescription,
      differentiationFromNormalStress: en.differentiationFromNormalStress,
      dsm5CriteriaSummary: en.dsm5CriteriaSummary
    };
  };

  // Helper to localize Question object
  const getLocalizedQuestion = (question: Question): Question => {
    if (language === 'vi') return question;
    const enText = ENGLISH_QUESTIONS[question.id];
    if (!enText) return question;
    return {
      ...question,
      text: enText
    };
  };

  // Helper to localize ClinicalScale object
  const getLocalizedScale = (scale: ClinicalScale): ClinicalScale => {
    if (language === 'vi') return scale;
    const en = ENGLISH_SCALES[scale.id];
    if (!en) return scale;

    return {
      ...scale,
      name: en.name,
      tag: en.tag,
      description: en.description,
      questions: scale.questions.map((q, qIndex) => {
        const enQ = en.questions[qIndex];
        if (!enQ) return q;
        return {
          ...q,
          text: enQ.text,
          options: q.options.map((opt, optIndex) => ({
            ...opt,
            label: enQ.options[optIndex] || opt.label
          }))
        };
      }),
      getSeverityLabel: (score: number) => {
        const orig = scale.getSeverityLabel(score);
        const enSeverity = en.getSeverityLabel(score);
        return {
          ...orig,
          level: enSeverity.level,
          advice: enSeverity.advice
        };
      }
    };
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        isIntroOpen,
        setIsIntroOpen: handleCloseIntro,
        getLocalizedDisorder,
        getLocalizedQuestion,
        getLocalizedScale
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
