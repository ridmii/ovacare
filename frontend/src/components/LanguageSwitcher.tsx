import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check, ChevronDown } from 'lucide-react';

interface Language {
  code: string;
  name: string;
  nativeLabel: string;
  short: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', nativeLabel: 'English', short: 'EN' },
  { code: 'si', name: 'Sinhala', nativeLabel: 'සිංහල', short: 'සිං' },
  { code: 'ta', name: 'Tamil', nativeLabel: 'தமிழ்', short: 'தமி' },
];

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const langCode = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
  const currentLanguage = languages.find((lang) => lang.code === langCode) || languages[0];

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-full shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-full border border-[#302B43] bg-[#1C192B] px-3.5 text-[#B8B1CC] transition-colors duration-200 hover:border-[#908BFA]/50 hover:text-[#F4F0FA] sm:w-auto sm:justify-start"
        aria-label={t('navbar.languageSelect')}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-[#908BFA]" />
          <span className="text-sm font-medium">{currentLanguage.nativeLabel}</span>
        </div>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#888197] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-[#302B43] bg-[#1C192B] shadow-2xl"
              role="listbox"
            >
              <div className="p-1.5">
                {languages.map((language) => {
                  const isActive = currentLanguage.code === language.code;
                  return (
                    <button
                      key={language.code}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => handleLanguageChange(language.code)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#908BFA]/15 text-[#F4F0FA]'
                          : 'text-[#B8B1CC] hover:bg-[#242037] hover:text-[#F4F0FA]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#242037] text-xs font-semibold text-[#908BFA]">
                          {language.short}
                        </span>
                        <div>
                          <div className="text-sm font-medium">{language.nativeLabel}</div>
                          <div className="text-xs text-[#888197]">{language.name}</div>
                        </div>
                      </div>
                      {isActive && <Check className="h-4 w-4 text-[#908BFA]" />}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#302B43] bg-[#171524] px-3 py-2 text-center text-[11px] text-[#888197]">
                {t('navbar.servingSriLanka')}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
