import React, { createContext, useContext, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { translations, defaultLanguage, type Language, type TranslationKey } from '@/lib/i18n';

interface LanguageContextType {
  currentLanguage: Language;
  languages: Language[];
  changeLanguage: (code: string) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('language');
    return stored ? JSON.parse(stored) : defaultLanguage;
  });

  // Fetch available languages from API
  const { data: apiLanguages = [] } = useQuery({
    queryKey: ['/api/languages'],
    retry: false,
  });

  // Combine default languages with API languages
  const languages: Language[] = [
    { code: 'en', name: 'English', active: true, isDefault: true },
    { code: 'yo', name: 'Yoruba', active: true, isDefault: false },
    { code: 'ha', name: 'Hausa', active: true, isDefault: false },
    { code: 'ig', name: 'Igbo', active: true, isDefault: false },
    { code: 'igala', name: 'Igala', active: true, isDefault: false },
    ...apiLanguages.filter((lang: any) => 
      !['en', 'yo', 'ha', 'ig', 'igala'].includes(lang.code)
    ),
  ];

  const changeLanguage = (code: string) => {
    const language = languages.find(lang => lang.code === code);
    if (language) {
      setCurrentLanguage(language);
      localStorage.setItem('language', JSON.stringify(language));
      
      // Update document language
      document.documentElement.lang = code;
    }
  };

  const t = (key: TranslationKey): string => {
    const languageTranslations = translations[currentLanguage.code];
    if (!languageTranslations) {
      return translations[defaultLanguage.code][key] || key;
    }
    return languageTranslations[key] || translations[defaultLanguage.code][key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = currentLanguage.code;
  }, [currentLanguage]);

  const value: LanguageContextType = {
    currentLanguage,
    languages,
    changeLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
