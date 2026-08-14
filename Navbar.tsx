import React, { useState, useEffect } from 'react';
import { ViewType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Home, ClipboardCheck, FileText, BookOpen, Info } from 'lucide-react';

interface NavbarProps {
  currentView: ViewType;
  onSwitchView: (view: ViewType) => void;
  onOpenCrisisModal: () => void;
  onOpenIntroModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSwitchView,
  onOpenCrisisModal,
  onOpenIntroModal
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      if (currentScrollPos < 15) {
        setIsVisible(true);
      } else {
        setIsVisible(prevScrollPos > currentScrollPos);
      }
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  const handleNavClick = (view: ViewType) => {
    onSwitchView(view);
    setIsMobileMenuOpen(false);
  };

  const handleIntroClick = () => {
    if (onOpenIntroModal) {
      onOpenIntroModal();
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`sticky top-0 z-50 bg-[#2E7D32] text-white shadow-md transition-transform duration-300 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      
      {/* ============================================================ */}
      {/* MOBILE HEADER LAYOUT (visible on mobile < md)                */}
      {/* Matches user screenshot: Logo | Info | EN/VI | SOS | MENU    */}
      {/* ============================================================ */}
      <div className="md:hidden max-w-6xl mx-auto px-2 py-2 flex items-center justify-between gap-1 w-full overflow-hidden">
        {/* Logo Lockup */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-1.5 cursor-pointer group flex-shrink-0"
        >
          <div className="w-8 h-8 bg-[#E3F5DE] rounded-full p-0.5 border-2 border-[#FFB238] flex items-center justify-center shadow-xs flex-shrink-0">
            <svg viewBox="0 0 100 100" className="w-6 h-6">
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
          <span className="font-heading text-sm sm:text-base font-extrabold tracking-tight">
            Jabsychologist
          </span>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-2 py-1 rounded-full text-[11px] font-bold flex items-center gap-0.5 transition-all active:scale-95"
            title={language === 'vi' ? 'Switch to English' : 'Đổi sang Tiếng Việt'}
          >
            <span className="text-xs leading-none">{language === 'vi' ? '🇻🇳' : '🇬🇧'}</span>
            <span className="font-extrabold">{language === 'vi' ? 'VI' : 'EN'}</span>
          </button>

          {/* Emergency Crisis SOS Button */}
          <button
            onClick={onOpenCrisisModal}
            className="bg-[#C62828] hover:bg-[#A0352A] text-white border-2 border-[#20301F] shadow-[1px_2px_0px_#20301F] px-2 py-1 rounded-full text-xs font-black flex items-center gap-1 transition-transform active:translate-y-0.5"
          >
            <span className="text-xs">☎</span>
            <span>SOS</span>
          </button>

          {/* MENU Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="bg-[#E3F5DE] hover:bg-[#D4EED0] text-[#20301F] border-2 border-[#20301F] shadow-[1.5px_2px_0px_#20301F] px-2 py-1 rounded-xl text-xs font-black flex items-center gap-1 transition-transform active:translate-y-0.5"
          >
            {isMobileMenuOpen ? (
              <>
                <X className="w-4 h-4 text-[#20301F]" />
                <span>{t('nav.close')}</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4 text-[#20301F]" />
                <span>{t('nav.menu')}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Expandable Menu Drawer Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#246328] border-t-2 border-[#20301F] px-3 py-3 shadow-inner flex flex-col gap-2">
          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2.5 transition-all border ${
              currentView === 'home'
                ? 'bg-white text-[#2E7D32] border-white shadow-xs font-black'
                : 'text-white border-white/20 hover:bg-white/10'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>{t('nav.home')}</span>
          </button>

          <button
            onClick={() => handleNavClick('triage')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2.5 transition-all border ${
              currentView === 'triage' || currentView === 'quiz' || currentView === 'report'
                ? 'bg-white text-[#2E7D32] border-white shadow-xs font-black'
                : 'text-white border-white/20 hover:bg-white/10'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>{t('nav.triage')}</span>
          </button>

          <button
            onClick={() => handleNavClick('scales-list')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2.5 transition-all border ${
              currentView === 'scales-list' || currentView === 'scale-test'
                ? 'bg-white text-[#2E7D32] border-white shadow-xs font-black'
                : 'text-white border-white/20 hover:bg-white/10'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{t('nav.scales')}</span>
          </button>

          <button
            onClick={() => handleNavClick('database')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2.5 transition-all border ${
              currentView === 'database'
                ? 'bg-white text-[#2E7D32] border-white shadow-xs font-black'
                : 'text-white border-white/20 hover:bg-white/10'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{t('nav.database')}</span>
          </button>

          <button
            onClick={() => handleNavClick('journal')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2.5 transition-all border ${
              currentView === 'journal'
                ? 'bg-[#FFB238] text-[#20301F] border-[#FFB238] shadow-xs font-black'
                : 'text-white border-white/20 hover:bg-white/10'
            }`}
          >
            <span className="text-base">📓</span>
            <span>{t('nav.journal')}</span>
          </button>

          {onOpenIntroModal && (
            <button
              onClick={handleIntroClick}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2.5 text-white border border-white/20 hover:bg-white/10 transition-all"
            >
              <Info className="w-4 h-4" />
              <span>{t('nav.intro')}</span>
            </button>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* DESKTOP HEADER LAYOUT (visible on desktop >= md)             */}
      {/* ============================================================ */}
      <div className="hidden md:flex max-w-6xl mx-auto px-4 py-2.5 flex-col gap-2 w-full">
        {/* Row 1: Logo & Tagline | Language & SOS */}
        <div className="flex items-center justify-between w-full">
          <div
            onClick={() => onSwitchView('home')}
            className="flex items-center gap-2 cursor-pointer group transition-transform duration-200 hover:scale-[1.02]"
          >
            <div className="w-9 h-9 bg-[#E3F5DE] rounded-full p-0.5 border-2 border-[#FFB238] flex items-center justify-center shadow-xs">
              <svg viewBox="0 0 100 100" className="w-7 h-7">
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
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg font-extrabold tracking-tight">
                Jabsychologist
              </span>
              <span className="text-xs font-semibold text-[#FFE8B8] opacity-90">
                {t('nav.tagline')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="bg-white/15 hover:bg-white/25 text-white border border-white/30 hover:border-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 transition-all active:scale-95"
              title={language === 'vi' ? 'Switch to English' : 'Đổi sang Tiếng Việt'}
            >
              <span className="text-sm leading-none">{language === 'vi' ? '🇻🇳' : '🇬🇧'}</span>
              <span className="font-extrabold">{language === 'vi' ? 'VI' : 'EN'}</span>
            </button>

            <button
              onClick={onOpenCrisisModal}
              className="bg-[#B94436] hover:bg-[#A0352A] text-white border border-[#20301F] shadow-xs px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 transition-transform active:scale-95"
            >
              <span>{t('nav.sos')}</span>
            </button>
          </div>
        </div>

        {/* Row 2: Desktop Nav Bar */}
        <div className="flex items-center gap-2 border-t border-white/15 pt-2">
          <button
            onClick={() => onSwitchView('home')}
            className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
              currentView === 'home'
                ? 'bg-white text-[#2E7D32] border-white shadow-xs font-black'
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
          >
            🏠 {t('nav.home')}
          </button>

          <button
            onClick={() => onSwitchView('triage')}
            className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
              currentView === 'triage' || currentView === 'quiz' || currentView === 'report'
                ? 'bg-white text-[#2E7D32] border-white shadow-xs font-black'
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
          >
            🧩 {t('nav.triage')}
          </button>

          <button
            onClick={() => onSwitchView('scales-list')}
            className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
              currentView === 'scales-list' || currentView === 'scale-test'
                ? 'bg-white text-[#2E7D32] border-white shadow-xs font-black'
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
          >
            📝 {t('nav.scales')}
          </button>

          <button
            onClick={() => onSwitchView('database')}
            className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
              currentView === 'database'
                ? 'bg-white text-[#2E7D32] border-white shadow-xs font-black'
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
          >
            📚 {t('nav.database')}
          </button>

          <button
            onClick={() => onSwitchView('journal')}
            className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
              currentView === 'journal'
                ? 'bg-[#FFB238] text-[#20301F] border-[#FFB238] shadow-xs font-black'
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
          >
            📓 {t('nav.journal')}
          </button>

          {onOpenIntroModal && (
            <button
              onClick={onOpenIntroModal}
              className="px-3 py-1 rounded-full text-xs font-bold border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-all"
            >
              ℹ️ {t('nav.intro')}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};



