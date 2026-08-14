import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface IntroModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IntroModal: React.FC<IntroModalProps> = ({ isOpen, onClose }) => {
  const { language, setLanguage, t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#FFFDF6] border-3 border-[#20301F] shadow-[4px_6px_0px_#20301F] rounded-3xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Mascot & Title */}
        <div className="bg-[#2E7D32] text-white p-4 sm:p-5 border-b-3 border-[#20301F] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Mascot Icon */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#E3F5DE] rounded-full p-0.5 border-2 border-[#FFB238] flex items-center justify-center shadow-md flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-8 h-8 sm:w-9 sm:h-9">
                <circle cx="50" cy="55" r="38" fill="#4CAF50" stroke="#20301F" strokeWidth="4" />
                <circle cx="34" cy="35" r="12" fill="#FFB238" stroke="#20301F" strokeWidth="3" />
                <circle cx="34" cy="35" r="5" fill="#20301F" />
                <line x1="32" y1="33" x2="36" y2="37" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="66" cy="35" r="12" fill="#FFB238" stroke="#20301F" strokeWidth="3" />
                <circle cx="66" cy="35" r="5" fill="#20301F" />
                <line x1="64" y1="33" x2="68" y2="37" stroke="#FFFFFF" strokeWidth="2.5" />
                <path d="M 32 62 Q 50 78 68 62" fill="none" stroke="#20301F" strokeWidth="4" strokeLinecap="round" />
                <circle cx="24" cy="54" r="6" fill="#FF8A80" opacity="0.6" />
                <circle cx="76" cy="54" r="6" fill="#FF8A80" opacity="0.6" />
              </svg>
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-white tracking-tight leading-snug">
                {t('intro.title')}
              </h2>
              <p className="text-[11px] sm:text-xs text-[#FFE8B8] font-semibold opacity-90">
                Jabsychologist • DSM-5
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg transition-colors"
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 font-body text-[#20301F] text-xs sm:text-sm leading-relaxed">
          {/* Subtitle Badge */}
          <div className="bg-[#E3F5DE] border-2 border-[#20301F] text-[#2E7D32] font-bold text-xs p-2.5 rounded-xl text-center">
            🧠 {t('intro.subtitle')}
          </div>

          {/* Description Paragraphs */}
          <p className="font-medium">
            {t('intro.desc1')}
          </p>

          <p className="font-medium text-[#2E7D32]">
            {t('intro.desc2')}
          </p>

          {/* Medical Disclaimer Callout */}
          <div className="bg-[#FFF8E7] border-2 border-[#F0902E] text-[#7A4B00] rounded-xl p-3 font-semibold text-xs leading-normal">
            {t('intro.disclaimer')}
          </div>

          {/* Language Selection Section */}
          <div className="pt-2 border-t border-[#E2EADF] space-y-2.5">
            <p className="font-extrabold text-xs sm:text-sm text-[#20301F] text-center">
              🌐 {t('intro.selectLang')}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLanguage('vi')}
                className={`flex items-center justify-center gap-2 p-3 rounded-2xl border-2 font-bold text-xs sm:text-sm transition-all ${
                  language === 'vi'
                    ? 'bg-[#2E7D32] text-white border-[#20301F] shadow-[2px_3px_0px_#20301F] scale-[1.02]'
                    : 'bg-white text-[#20301F] border-[#CBD5E1] hover:border-[#20301F] hover:bg-slate-50'
                }`}
              >
                <span className="text-xl">🇻🇳</span>
                <span>Tiếng Việt</span>
                {language === 'vi' && <span className="text-xs">✓</span>}
              </button>

              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`flex items-center justify-center gap-2 p-3 rounded-2xl border-2 font-bold text-xs sm:text-sm transition-all ${
                  language === 'en'
                    ? 'bg-[#2E7D32] text-white border-[#20301F] shadow-[2px_3px_0px_#20301F] scale-[1.02]'
                    : 'bg-white text-[#20301F] border-[#CBD5E1] hover:border-[#20301F] hover:bg-slate-50'
                }`}
              >
                <span className="text-xl">🇬🇧</span>
                <span>English</span>
                {language === 'en' && <span className="text-xs">✓</span>}
              </button>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 border-t-2 border-[#E2EADF] bg-[#F8FCF7] flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto btn-sticker btn-sticker-primary text-xs sm:text-sm px-6 py-2.5"
          >
            <span>{t('intro.startBtn')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
