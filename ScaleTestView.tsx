import React, { useState } from 'react';
import { CLINICAL_SCALES } from '../data/clinicalScales';
import { ViewType } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ScaleTestViewProps {
  scaleId: 'PHQ-9' | 'GAD-7' | 'PCL-5' | 'PSS-10';
  onBackToScales: () => void;
  onSwitchView: (view: ViewType) => void;
}

export const ScaleTestView: React.FC<ScaleTestViewProps> = ({
  scaleId,
  onBackToScales,
  onSwitchView
}) => {
  const { language, t, getLocalizedScale } = useLanguage();
  const rawScale = CLINICAL_SCALES.find(s => s.id === scaleId) || CLINICAL_SCALES[0];
  const scale = getLocalizedScale(rawScale);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const currentQ = scale.questions[currentIdx];
  const progressPct = Math.round(((currentIdx + (isCompleted ? 1 : 0)) / scale.questionCount) * 100);

  const handleSelectOption = (score: number) => {
    if (!currentQ) return;
    const nextAnswers = { ...answers, [currentQ.id]: score };
    setAnswers(nextAnswers);

    if (currentIdx + 1 < scale.questions.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const totalScore = Object.values(answers).reduce<number>((acc, v) => acc + Number(v || 0), 0);
  const severity = scale.getSeverityLabel(totalScore);

  const handleReset = () => {
    setAnswers({});
    setCurrentIdx(0);
    setIsCompleted(false);
  };

  if (isCompleted) {
    return (
      <div className="bg-white border-3 border-[#20301F] rounded-3xl p-6 md:p-8 shadow-[6px_8px_0px_#20301F] space-y-6 animate-fade-in max-w-3xl mx-auto">
        <div className="text-center space-y-2 pb-4 border-b border-[#E2EADF]">
          <span className="font-mono text-xs font-bold bg-[#E3F5DE] text-[#2E7D32] px-3.5 py-1 rounded-full border border-[#CBEAC2]">
            {language === 'vi' ? `Kết quả Thang đo Chuẩn hóa ${scale.shortName}` : `Standardized Results: ${scale.shortName}`}
          </span>
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-[#20301F]">
            {scale.name}
          </h1>
        </div>

        {/* Score Card */}
        <div className="bg-[#FAFDF9] border-2 border-[#CBEAC2] rounded-2xl p-6 text-center space-y-3">
          <div className="text-xs font-bold text-[#8A9A85] uppercase tracking-wider">
            {language === 'vi' ? 'Tổng điểm của bạn' : 'Your Total Score'}
          </div>
          <div className="font-mono text-4xl md:text-5xl font-extrabold text-[#2E7D32]">
            {totalScore} <span className="text-xl text-[#8A9A85]">/ {scale.maxScore}</span>
          </div>
          <div className="inline-block px-4 py-1.5 rounded-full font-bold text-sm bg-[#E3F5DE] text-[#2E7D32]">
            {severity.level}
          </div>
        </div>

        {/* Clinical Advice Box */}
        <div className="bg-[#FFFDF5] border-2 border-[#FFB238] rounded-2xl p-5 text-sm text-[#6B5219] space-y-2">
          <strong className="block font-heading text-base text-[#20301F]">
            💡 {language === 'vi' ? 'Nhận xét Lâm sàng & Khuyến nghị:' : 'Clinical Impression & Guidance:'}
          </strong>
          <p className="leading-relaxed">{severity.advice}</p>
          <p className="text-xs text-[#8A9A85] pt-2 italic border-t border-[#F5E8C7]">
            * {language === 'vi' ? 'Điểm số và khuyến nghị chỉ mang tính tham khảo sàng lọc, không phải chẩn đoán y khoa chính thức theo tiêu chuẩn DSM-5.' : 'Scores and recommendations are for educational screening only — not a formal medical diagnosis.'}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-[#E2EADF]">
          <button
            onClick={handleReset}
            className="btn-sticker btn-sticker-outline text-sm"
          >
            🔄 {language === 'vi' ? 'Làm lại thang đo này' : 'Retake this Scale'}
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToScales}
              className="btn-sticker btn-sticker-secondary text-sm"
            >
              ← {language === 'vi' ? 'Chọn thang đo khác' : 'Select Another Scale'}
            </button>

            <button
              onClick={() => onSwitchView('triage')}
              className="btn-sticker btn-sticker-primary text-sm"
            >
              {language === 'vi' ? 'Bắt đầu khảo sát →' : 'Start Screening →'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border-3 border-[#20301F] rounded-3xl p-6 md:p-8 shadow-[5px_6px_0px_#20301F] space-y-6 animate-fade-in max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 pb-3 border-b border-[#E2EADF]">
        <div>
          <span className="font-mono text-xs font-bold text-[#8A9A85] uppercase">
            {scale.tag} • {scale.shortName}
          </span>
          <h1 className="font-heading text-xl md:text-2xl font-extrabold text-[#20301F]">
            {language === 'vi' ? `Câu hỏi ${currentIdx + 1} / ${scale.questionCount}` : `Question ${currentIdx + 1} of ${scale.questionCount}`}
          </h1>
        </div>
        <button
          onClick={onBackToScales}
          className="text-sm font-bold text-[#8A9A85] hover:text-[#20301F]"
        >
          × {language === 'vi' ? 'Hủy bỏ' : 'Cancel'}
        </button>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2.5 bg-[#E2EADF] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#4CAF50] rounded-full transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Question Text */}
      <h2 className="font-heading text-lg md:text-xl font-extrabold text-[#20301F] py-4">
        {currentQ?.text}
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {currentQ?.options.map(opt => (
          <button
            key={opt.score}
            onClick={() => handleSelectOption(opt.score)}
            className="w-full bg-white hover:bg-[#F8FCF7] border-2 border-[#20301F] shadow-[2px_3px_0px_#20301F] rounded-2xl p-4 font-body font-bold text-base text-[#20301F] text-left transition-all hover:translate-x-0.5 border-l-8 border-l-[#4CAF50]"
          >
            <span>{opt.label.replace(/\s*\(\d+\)$/, '')}</span>
          </button>
        ))}
      </div>

      {/* Navigation footer */}
      <div className="flex items-center justify-between pt-4 border-t border-[#E2EADF]">
        <button
          onClick={() => {
            if (currentIdx > 0) setCurrentIdx(prev => prev - 1);
          }}
          disabled={currentIdx === 0}
          className={`text-sm font-bold text-[#8A9A85] hover:text-[#20301F] ${
            currentIdx === 0 ? 'opacity-30 cursor-not-allowed' : ''
          }`}
        >
          ← {language === 'vi' ? 'Câu trước' : 'Previous'}
        </button>

        <span className="text-xs text-[#8A9A85]">
          {language === 'vi' ? 'Hãy chọn phương án đúng nhất với trải nghiệm của bạn trong 2 tuần qua' : 'Choose the option that best describes your experience over the past 2 weeks'}
        </span>
      </div>
    </div>
  );
};

