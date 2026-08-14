import React from 'react';
import { Disorder, UserProfile, ViewType } from '../types';
import { DSM5_DISORDERS } from '../data/disorders';
import { Gauge } from './Gauge';
import { BayesianEngine } from '../utils/bayesEngine';
import { useLanguage } from '../context/LanguageContext';

interface ReportViewProps {
  priors: Record<string, number>;
  profile: UserProfile;
  onSwitchView: (view: ViewType) => void;
  onResetQuiz: () => void;
}

export const ReportView: React.FC<ReportViewProps> = ({
  priors,
  profile,
  onSwitchView,
  onResetQuiz
}) => {
  const { language, t, getLocalizedDisorder } = useLanguage();

  // Sort disorders by descending posterior probability
  const sortedMatches = Object.entries(priors)
    .sort((a, b) => Number(b[1]) - Number(a[1]))
    .map(([id, prob]) => {
      const origDisorder = DSM5_DISORDERS.find(d => d.id === id);
      if (!origDisorder) return { disorder: undefined, probability: Number(prob) };
      const localized = getLocalizedDisorder(origDisorder);
      return { disorder: localized, probability: Number(prob) };
    })
    .filter(item => item.disorder !== undefined) as { disorder: Disorder; probability: number }[];

  const topMatch = sortedMatches[0];
  const topThree = sortedMatches.slice(0, 3);
  const confidencePercent = BayesianEngine.getConfidencePercent(priors);

  if (!topMatch || !topMatch.disorder) {
    return (
      <div className="bg-white border-2 border-[#CBEAC2] rounded-3xl p-8 text-center">
        <p>{language === 'vi' ? 'Không có dữ liệu báo cáo. Hãy bắt đầu làm trắc nghiệm trước nhé!' : 'No screening report data available. Please complete the quiz first!'}</p>
        <button
          onClick={() => onSwitchView('triage')}
          className="btn-sticker btn-sticker-primary mt-4"
        >
          {language === 'vi' ? 'Khảo sát Sơ bộ' : 'Start Screening'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Gradient Header Card */}
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#1E5321] text-white rounded-3xl p-6 md:p-8 shadow-[0_10px_30px_rgba(46,125,50,0.2)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full border border-white/25 uppercase tracking-wide">
              {language === 'vi' ? 'Báo cáo Phân tích Bayes DSM-5' : 'DSM-5 Bayesian Analysis Report'}
            </span>
            <h1 className="font-heading text-3xl font-extrabold leading-tight">
              {language === 'vi' ? `Báo cáo Sàng lọc — ${profile.name}` : `Screening Report — ${profile.name}`}
            </h1>
            <div className="text-sm text-[#E3F5DE]/90 flex flex-wrap items-center gap-4">
              <span>{language === 'vi' ? 'Ngày thực hiện:' : 'Date:'} {new Date().toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')}</span>
              <span>•</span>
              <span>{language === 'vi' ? 'Độ tuổi:' : 'Age:'} {profile.age}</span>
              <span>•</span>
              <span>
                {language === 'vi' ? 'Mức độ stress công việc:' : 'Work stress level:'}{' '}
                {profile.workStress === 'severe_burnout'
                  ? (language === 'vi' ? 'Rất cao / Burnout' : 'Severe Burnout')
                  : (profile.workStress === 'high' ? (language === 'vi' ? 'Cao' : 'High') : (language === 'vi' ? 'Bình thường' : 'Normal'))}
              </span>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center bg-white/10 rounded-2xl p-4 border border-white/15">
            <Gauge
              value={confidencePercent}
              label={language === 'vi' ? 'Độ tin cậy Mô hình' : 'Model Confidence'}
              sublabel={language === 'vi' ? '(Thuật toán Bayes)' : '(Bayesian Inference)'}
              color="#FFB238"
            />
          </div>
        </div>
      </div>

      {/* Top 3 DSM-5 Matching Predictions */}
      <div className="bg-white border-2 border-[#CBEAC2] rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
        <h2 className="font-heading text-2xl font-extrabold text-[#2E7D32] flex items-center gap-2">
          <span>📊</span>
          <span>{language === 'vi' ? 'Kết quả Dự đoán Tương thích Hàng đầu theo DSM-5' : 'Top DSM-5 Diagnostic Probability Matches'}</span>
        </h2>
        <p className="text-sm text-[#4F6350]">
          {language === 'vi'
            ? 'Các kết quả được xếp hạng theo xác suất hậu nghiệm (Posterior Probability) dựa trên câu trả lời của bạn, đối chiếu với tiêu chuẩn lâm sàng và tần suất dịch tễ học.'
            : 'Ranked by posterior probability based on your answers, calculated via Bayes rule against DSM-5 criteria and epidemiological priors.'}
        </p>

        <div className="space-y-6">
          {topThree.map((item, idx) => {
            const isTop = idx === 0;
            const matchPct = Math.round(item.probability * 100);
            const badgeClass =
              matchPct >= 50
                ? 'bg-[#E8F5E9] text-[#2E7D32] border-[#A5D6A7]'
                : matchPct >= 25
                ? 'bg-[#FFF3E0] text-[#E65100] border-[#FFCC80]'
                : 'bg-[#F5F5F5] text-[#616161] border-[#E0E0E0]';

            return (
              <div
                key={item.disorder.id}
                className={`rounded-2xl p-5 md:p-6 transition-all ${
                  isTop
                    ? 'border-3 border-[#4CAF50] bg-[#FAFDF9] shadow-md'
                    : 'border-2 border-[#CBEAC2] bg-white'
                }`}
              >
                <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                  <span className={`font-mono font-bold text-xs px-3 py-1 rounded-full border ${badgeClass}`}>
                    {language === 'vi' ? 'Tỉ lệ Tương thích Bayes:' : 'Bayesian Match Likelihood:'} {matchPct}%
                  </span>

                  {isTop && (
                    <span className="bg-[#FFB238] text-[#20301F] font-extrabold text-xs px-3 py-1 rounded-full shadow-sm">
                      ✦ {language === 'vi' ? 'Tương thích Cao nhất' : 'Highest Match'}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-xl md:text-2xl font-extrabold text-[#20301F] mb-1">
                  {item.disorder.name}
                </h3>
                <div className="font-mono text-xs text-[#4F6350] mb-4">
                  {language === 'vi' ? 'Mã chẩn đoán:' : 'Diagnostic Code:'} {item.disorder.code} • [{item.disorder.category}]
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2.5 bg-[#E2EADF] rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-[#4CAF50] rounded-full transition-all duration-700"
                    style={{ width: `${matchPct}%` }}
                  />
                </div>

                <p className="text-sm text-[#20301F] mb-4 leading-relaxed">
                  <strong>{language === 'vi' ? 'Mô tả lâm sàng:' : 'Clinical Description:'}</strong> {item.disorder.clinicalDescription}
                </p>

                {/* Differentiation from Normal Stress Box */}
                <div className="bg-[#E3F5DE] border border-[#CBEAC2] rounded-xl p-4 text-sm text-[#2E7D32]">
                  <strong>💡 {language === 'vi' ? 'Phân biệt với Stress thông thường:' : 'Differentiation from Normal Stress:'}</strong> {item.disorder.differentiationFromNormalStress}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clinical Guidance Box */}
      <div className="bg-white border-2 border-[#CBEAC2] rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
        <h3 className="font-heading text-xl font-extrabold text-[#2E7D32] flex items-center gap-2">
          <span>💡</span>
          <span>{language === 'vi' ? 'Khuyến nghị Định hướng Chăm sóc Sức khỏe Tinh thần' : 'Clinical Guidance & Recommended Next Steps'}</span>
        </h3>
        
        <div className="space-y-4 text-sm md:text-base text-[#20301F] leading-relaxed">
          <div className="p-4 bg-[#FAFDF9] rounded-2xl border border-[#CBEAC2]">
            <h4 className="font-heading font-extrabold text-[#2E7D32] mb-1">
              1. {language === 'vi' ? 'Đánh giá Khái quát' : 'Overall Assessment'}
            </h4>
            <p className="text-sm text-[#4F6350]">
              {language === 'vi' ? (
                <>
                  Mô hình suy luận Bayes phân tích biểu hiện của bạn cho thấy độ tương thích cao nhất với <strong>{topMatch.disorder.name}</strong> ({Math.round(topMatch.probability * 100)}%). Hãy thực hiện thêm các thang đo tiêu chuẩn (như PHQ-9, GAD-7) để có kết quả tầm soát định lượng hơn.
                </>
              ) : (
                <>
                  Our Bayesian inference model indicates the highest compatibility with <strong>{topMatch.disorder.name}</strong> ({Math.round(topMatch.probability * 100)}%). Consider completing standardized clinical scales (such as PHQ-9 or GAD-7) for further quantitative measurement.
                </>
              )}
            </p>
          </div>

          <div className="p-4 bg-[#E3F5DE] rounded-2xl border border-[#4CAF50]">
            <h4 className="font-heading font-extrabold text-[#2E7D32] mb-2">
              2. {language === 'vi' ? 'Các bước Hành động Tiếp theo' : 'Actionable Next Steps'}
            </h4>
            <ul className="space-y-2 text-sm text-[#20301F]">
              <li className="flex items-start gap-2">
                <span className="font-mono font-bold text-xs bg-[#2E7D32] text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                <span>{language === 'vi' ? 'Thực hiện kiểm tra bổ sung với Thang đo Lâm sàng (PHQ-9 / GAD-7) để đánh giá chính xác mức độ trầm cảm hoặc lo âu.' : 'Take supplementary standardized questionnaires (PHQ-9 / GAD-7) to assess depression or anxiety severity.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono font-bold text-xs bg-[#2E7D32] text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                <span>{language === 'vi' ? 'Duy trì thói quen vận động nhẹ nhàng, ngủ đủ 7-8 tiếng và điều chỉnh khối lượng công việc để giảm thiểu nguy cơ Burnout.' : 'Maintain gentle exercise, ensure 7-8 hours of regular sleep, and manage workload to prevent occupational burnout.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono font-bold text-xs bg-[#2E7D32] text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                <span>{language === 'vi' ? 'Nếu các triệu chứng kéo dài gây ảnh hưởng lớn đến sinh hoạt hàng ngày, hãy đặt lịch tư vấn với chuyên gia y tế / nhà tâm lý lâm sàng.' : 'If symptoms persist or impair daily functioning, consult a licensed mental health professional or psychiatrist.'}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Privacy Note */}
      <div className="text-center text-xs text-[#8A9A85]">
        🔒 {language === 'vi' ? 'Kết quả này chỉ hiển thị trong phiên làm việc hiện tại trên trình duyệt của bạn — không được lưu trữ hay gửi đi bất kỳ đâu.' : 'Results are strictly confidential and stored locally in your current session — never transmitted externally.'}
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
        <button
          onClick={onResetQuiz}
          className="btn-sticker btn-sticker-outline"
        >
          🔄 {language === 'vi' ? 'Khảo sát lại từ đầu' : 'Restart Screening'}
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onSwitchView('scales-list')}
            className="btn-sticker btn-sticker-primary"
          >
            <span>📝 {language === 'vi' ? 'Làm Thang đo Lâm sàng (PHQ-9/GAD-7)' : 'Take Clinical Scales (PHQ-9/GAD-7)'}</span>
          </button>

          <button
            onClick={() => onSwitchView('database')}
            className="btn-sticker btn-sticker-outline"
          >
            <span>📚 {language === 'vi' ? 'Tra cứu Giải thích DSM-5' : 'Explore DSM-5 Guide'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

