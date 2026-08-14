import React from 'react';
import { Question } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface QuizViewProps {
  currentQuestion: Question | null;
  stepCount: number;
  totalEstSteps: number;
  confidencePercent: number;
  onAnswer: (weight: number) => void;
  onPopPrevious: () => void;
  canPopPrevious: boolean;
  onFinishEarly: () => void;
}

const MASCOT_MESSAGES_VI = [
  "Cảm ơn bạn đã tin tưởng chia sẻ. Hãy tiếp tục chọn nhé! 🐸",
  "Jabsy đang phân tích xác suất Bayes động... 🧠",
  "Mỗi câu trả lời giúp mô hình thu hẹp chính xác hơn theo DSM-5! ✨",
  "Bạn đang làm rất tốt! Thêm một vài câu hỏi trọng tâm nữa nào. 📊",
  "Đang tinh chỉnh câu hỏi dựa theo phản hồi và độ tuổi của bạn... 🔍"
];

const MASCOT_MESSAGES_EN = [
  "Thank you for sharing with confidence. Please continue! 🐸",
  "Jabsy is analyzing dynamic Bayesian probability... 🧠",
  "Each answer narrows down the DSM-5 diagnostic space! ✨",
  "You're doing great! Just a few more focused questions. 📊",
  "Refining next question based on your age and responses... 🔍"
];

export const QuizView: React.FC<QuizViewProps> = ({
  currentQuestion,
  stepCount,
  totalEstSteps,
  confidencePercent,
  onAnswer,
  onPopPrevious,
  canPopPrevious,
  onFinishEarly
}) => {
  const { language, t, getLocalizedQuestion } = useLanguage();

  if (!currentQuestion) {
    return (
      <div className="bg-white border-2 border-[#CBEAC2] rounded-3xl p-8 text-center space-y-4">
        <div className="text-xl font-bold text-[#2E7D32]">
          {language === 'vi' ? 'Đang chuẩn bị câu hỏi lâm sàng tiếp theo...' : 'Preparing next clinical question...'}
        </div>
      </div>
    );
  }

  const localizedQuestion = getLocalizedQuestion(currentQuestion);
  const mascotMessages = language === 'vi' ? MASCOT_MESSAGES_VI : MASCOT_MESSAGES_EN;
  const mascotMsg = mascotMessages[(stepCount - 1) % mascotMessages.length] || mascotMessages[0];
  const progressWidth = Math.min(100, Math.max(8, Math.round((stepCount / totalEstSteps) * 100)));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Mascot Speech Bubble Header */}
      <div className="bg-[#E3F5DE] border-2 border-[#CBEAC2] rounded-3xl p-4 md:p-6 flex items-center gap-4 shadow-sm">
        <div className="w-16 h-16 flex-shrink-0 bg-white rounded-full border-2 border-[#20301F] p-1.5 flex items-center justify-center shadow-[2px_3px_0px_#20301F]">
          <svg viewBox="0 0 100 100" className="w-12 h-12">
            <circle cx="50" cy="55" r="40" fill="#4CAF50" stroke="#20301F" strokeWidth="4" />
            <circle cx="32" cy="32" r="14" fill="#FFB238" stroke="#20301F" strokeWidth="3" />
            <circle cx="32" cy="32" r="6" fill="#20301F" />
            <line x1="29" y1="29" x2="35" y2="35" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="68" cy="32" r="14" fill="#FFB238" stroke="#20301F" strokeWidth="3" />
            <circle cx="68" cy="32" r="6" fill="#20301F" />
            <line x1="65" y1="29" x2="71" y2="35" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M 30 64 Q 50 82 70 64" fill="none" stroke="#20301F" strokeWidth="5" strokeLinecap="round" />
            <circle cx="22" cy="54" r="7" fill="#FF8A80" opacity="0.6" />
            <circle cx="78" cy="54" r="7" fill="#FF8A80" opacity="0.6" />
          </svg>
        </div>

        <div className="speech-bubble w-full">
          <div className="font-heading font-extrabold text-base text-[#2E7D32]">
            {language === 'vi' ? 'Jabsy đang lắng nghe... 🐸' : 'Jabsy is listening... 🐸'}
          </div>
          <div className="text-sm text-[#20301F]">
            {mascotMsg}
          </div>
        </div>
      </div>

      {/* Quiz Card */}
      <div className="bg-white border-3 border-[#20301F] rounded-3xl p-6 md:p-8 shadow-[5px_6px_0px_#20301F]">
        {/* Header Badges */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <span className="font-mono bg-[#E3F5DE] text-[#2E7D32] font-bold text-xs md:text-sm px-3.5 py-1.5 rounded-full border border-[#CBEAC2]">
            {language === 'vi' ? `Câu hỏi ${stepCount}` : `Question ${stepCount}`}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 bg-[#E2EADF] rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-[#4CAF50] rounded-full transition-all duration-500"
            style={{ width: `${progressWidth}%` }}
          />
        </div>



        {/* Main Question Text */}
        <h2 className="font-heading text-xl md:text-2xl font-extrabold text-[#20301F] mb-6 leading-snug">
          {localizedQuestion.text}
        </h2>

        {/* 5 Likert Option Buttons */}
        <div className="space-y-2.5 sm:space-y-3">
          <button
            onClick={() => onAnswer(1.0)}
            className="w-full bg-white hover:bg-[#F0FDF4] border-2 border-[#20301F] shadow-[2px_3px_0px_#20301F] rounded-2xl p-3 sm:p-4 font-body font-bold text-xs sm:text-sm md:text-base text-[#20301F] text-left flex items-center justify-between gap-2 transition-all hover:translate-x-0.5 border-l-8 border-l-[#2E7D32]"
          >
            <span>{language === 'vi' ? 'Rõ rệt / Rất thường xuyên / Hoàn toàn đồng ý' : 'Definitely / Very Frequently / Strongly Agree'}</span>
            <span className="text-emerald-700 font-extrabold text-xs sm:text-sm flex-shrink-0">✦✦✦</span>
          </button>

          <button
            onClick={() => onAnswer(0.75)}
            className="w-full bg-white hover:bg-[#F0FDF4] border-2 border-[#20301F] shadow-[2px_3px_0px_#20301F] rounded-2xl p-3 sm:p-4 font-body font-bold text-xs sm:text-sm md:text-base text-[#20301F] text-left flex items-center justify-between gap-2 transition-all hover:translate-x-0.5 border-l-8 border-l-[#4CAF50]"
          >
            <span>{language === 'vi' ? 'Thỉnh thoảng / Mức độ vừa phải / Đồng ý' : 'Occasionally / Moderate / Agree'}</span>
            <span className="text-emerald-600 font-extrabold text-xs sm:text-sm flex-shrink-0">✦✦</span>
          </button>

          <button
            onClick={() => onAnswer(0.50)}
            className="w-full bg-white hover:bg-[#FFF9E6] border-2 border-[#20301F] shadow-[2px_3px_0px_#20301F] rounded-2xl p-3 sm:p-4 font-body font-bold text-xs sm:text-sm md:text-base text-[#20301F] text-left flex items-center justify-between gap-2 transition-all hover:translate-x-0.5 border-l-8 border-l-[#F0902E]"
          >
            <span>{language === 'vi' ? 'Khó nói / Trung lập / Không chắc chắn' : 'Uncertain / Neutral / Not Sure'}</span>
            <span className="text-amber-600 font-extrabold text-xs sm:text-sm flex-shrink-0">✦</span>
          </button>

          <button
            onClick={() => onAnswer(0.25)}
            className="w-full bg-white hover:bg-[#F8FCF7] border-2 border-[#20301F] shadow-[2px_3px_0px_#20301F] rounded-2xl p-3 sm:p-4 font-body font-bold text-xs sm:text-sm md:text-base text-[#20301F] text-left flex items-center justify-between gap-2 transition-all hover:translate-x-0.5 border-l-8 border-l-[#8A9A85]"
          >
            <span>{language === 'vi' ? 'Hiếm khi xuất hiện / Phản đối' : 'Rarely / Mild / Disagree'}</span>
            <span className="text-slate-500 font-extrabold text-xs sm:text-sm flex-shrink-0">-</span>
          </button>

          <button
            onClick={() => onAnswer(0.00)}
            className="w-full bg-white hover:bg-[#F8FCF7] border-2 border-[#20301F] shadow-[2px_3px_0px_#20301F] rounded-2xl p-3 sm:p-4 font-body font-bold text-xs sm:text-sm md:text-base text-[#20301F] text-left flex items-center justify-between gap-2 transition-all hover:translate-x-0.5 border-l-8 border-l-[#CBD5E1]"
          >
            <span>{language === 'vi' ? 'Hoàn toàn không có / Hoàn toàn phản đối' : 'Not At All / Strongly Disagree'}</span>
            <span className="text-slate-400 font-extrabold text-xs sm:text-sm flex-shrink-0">✕</span>
          </button>
        </div>

        {/* Footer Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 mt-6 sm:mt-8 pt-4 border-t border-[#E2EADF]">
          <button
            type="button"
            onClick={onPopPrevious}
            disabled={!canPopPrevious}
            className={`btn-sticker btn-sticker-outline text-xs sm:text-sm ${
              !canPopPrevious ? 'opacity-40 cursor-not-allowed shadow-none' : ''
            }`}
          >
            ← {language === 'vi' ? 'Câu trước' : 'Previous'}
          </button>

          <button
            type="button"
            onClick={onFinishEarly}
            className="btn-sticker btn-sticker-secondary text-xs sm:text-sm"
          >
            🏁 {language === 'vi' ? 'Kết thúc sớm & Xem báo cáo' : 'Finish Early & View Report'}
          </button>
        </div>
      </div>
    </div>
  );
};

