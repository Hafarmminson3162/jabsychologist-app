import React from 'react';
import { CLINICAL_SCALES } from '../data/clinicalScales';
import { UserProfile, ViewType, ClinicalScale } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ScalesListViewProps {
  profile: UserProfile | null;
  onSelectScale: (scaleId: 'PHQ-9' | 'GAD-7' | 'PCL-5' | 'PSS-10') => void;
  onSwitchView: (view: ViewType) => void;
}

export const ScalesListView: React.FC<ScalesListViewProps> = ({
  profile,
  onSelectScale,
  onSwitchView
}) => {
  const { language, t, getLocalizedScale } = useLanguage();
  const isBurnout =
    profile?.workStress === 'severe_burnout' || profile?.workStress === 'high';

  const localizedScales = CLINICAL_SCALES.map((s: ClinicalScale) => getLocalizedScale(s));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white border-2 border-[#CBEAC2] rounded-3xl p-6 md:p-8 shadow-[0_10px_30px_rgba(46,125,50,0.08)]">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-3">
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-[#2E7D32] flex items-center gap-2">
            <span>📝</span>
            <span>{language === 'vi' ? 'Thang đo Sức khỏe Tinh thần Chuẩn hóa Quốc tế' : 'Standardized Mental Health Assessment Scales'}</span>
          </h1>
          <button
            onClick={() => onSwitchView('home')}
            className="text-sm font-bold text-[#8A9A85] hover:text-[#20301F]"
          >
            ← {language === 'vi' ? 'Quay lại Trang chủ' : 'Back to Home'}
          </button>
        </div>

        <p className="text-sm md:text-base text-[#4F6350]">
          {language === 'vi'
            ? 'Các bộ câu hỏi tự báo cáo chuẩn hóa (PHQ-9, GAD-7, PSS-10) được sử dụng rộng rãi trong tâm lý học lâm sàng để xác định định lượng mức độ nghiêm trọng của triệu chứng.'
            : 'Validated self-report inventories (PHQ-9, GAD-7, PSS-10) widely used in clinical psychology to quantitatively measure symptom severity.'}
        </p>

        {isBurnout && (
          <div className="mt-4 bg-[#FFFDF5] border border-[#FFB238] rounded-xl p-3 text-xs text-[#6B5219]">
            💡 <strong>{language === 'vi' ? 'Gợi ý từ Jabsy cho hồ sơ của bạn:' : 'Jabsy Recommendation for your profile:'}</strong> {language === 'vi' ? 'Do bạn báo cáo áp lực công việc cao / kiệt sức (Burnout), chúng mình khuyên bạn làm thêm thang đo PSS-10 (Thang đo Nhận thức Stress) để đánh giá mức độ kiểm soát stress nghề nghiệp!' : 'Given your reported high work stress / burnout profile, we recommend taking the PSS-10 (Perceived Stress Scale) to evaluate occupational stress management!'}
          </div>
        )}
      </div>

      {/* Grid of Scales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {localizedScales.map(scale => {
          const isRecommended = isBurnout && scale.id === 'PSS-10';

          return (
            <div
              key={scale.id}
              className={`bg-white border-2 rounded-3xl p-6 flex flex-col justify-between shadow-sm transition-all hover:-translate-y-1 ${
                isRecommended
                  ? 'border-[#FFB238] bg-[#FFFBF0]'
                  : 'border-[#CBEAC2]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <span className="font-mono text-xs font-bold bg-[#E3F5DE] text-[#2E7D32] px-3 py-1 rounded-full border border-[#CBEAC2]">
                    {scale.tag}
                  </span>
                  <span className="text-xs font-bold text-[#8A9A85]">
                    ⏱️ ~{scale.estMinutes} {language === 'vi' ? 'phút' : 'min'}
                  </span>
                </div>

                <h2 className="font-heading text-xl font-extrabold text-[#20301F] mb-2">
                  {scale.name}
                </h2>

                <p className="text-sm text-[#4F6350] mb-4 leading-relaxed">
                  {scale.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2EADF] space-y-3">
                <div className="text-xs text-[#8A9A85] flex items-center justify-between">
                  <span>{language === 'vi' ? 'Số câu hỏi:' : 'Questions:'} <strong>{scale.questionCount}</strong></span>
                  <span>{language === 'vi' ? 'Thang điểm:' : 'Score Range:'} <strong>0 - {scale.maxScore}</strong></span>
                </div>

                <button
                  onClick={() => onSelectScale(scale.id)}
                  className="w-full btn-sticker btn-sticker-primary justify-center text-sm"
                >
                  <span>{language === 'vi' ? `Làm thang đo ${scale.shortName} →` : `Take ${scale.shortName} →`}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

