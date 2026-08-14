import React from 'react';
import { ViewType } from '../types';
import { Gauge } from './Gauge';
import { useLanguage } from '../context/LanguageContext';

interface HomeViewProps {
  onSwitchView: (view: ViewType) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSwitchView }) => {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Mascot Welcome Box */}
      <div className="bg-[#E3F5DE] border-2 border-[#CBEAC2] rounded-3xl p-6 flex flex-col md:flex-row items-center md:items-start gap-6 shadow-sm">
        {/* Cute Jabsy Frog Mascot Illustration */}
        <div className="w-24 h-24 flex-shrink-0 bg-white rounded-full border-3 border-[#20301F] p-2 flex items-center justify-center shadow-[3px_4px_0px_#20301F]">
          <svg viewBox="0 0 100 100" className="w-20 h-20">
            <circle cx="50" cy="55" r="40" fill="#4CAF50" stroke="#20301F" strokeWidth="4" />
            {/* Eyes with yellow border and white X */}
            <circle cx="32" cy="32" r="14" fill="#FFB238" stroke="#20301F" strokeWidth="3" />
            <circle cx="32" cy="32" r="6" fill="#20301F" />
            <line x1="29" y1="29" x2="35" y2="35" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="68" cy="32" r="14" fill="#FFB238" stroke="#20301F" strokeWidth="3" />
            <circle cx="68" cy="32" r="6" fill="#20301F" />
            <line x1="65" y1="29" x2="71" y2="35" stroke="#FFFFFF" strokeWidth="3" />
            {/* Smile */}
            <path d="M 30 64 Q 50 82 70 64" fill="none" stroke="#20301F" strokeWidth="5" strokeLinecap="round" />
            {/* Rosy Cheeks */}
            <circle cx="22" cy="54" r="7" fill="#FF8A80" opacity="0.6" />
            <circle cx="78" cy="54" r="7" fill="#FF8A80" opacity="0.6" />
          </svg>
        </div>

        {/* Speech Bubble */}
        <div className="speech-bubble w-full">
          <div className="font-heading font-extrabold text-lg text-[#2E7D32] mb-1">
            {language === 'vi' ? 'Chào bạn, mình là Jabsy! 🐸' : 'Hello, I am Jabsy! 🐸'}
          </div>
          <div className="text-sm md:text-base text-[#20301F] leading-relaxed">
            {language === 'vi' ? (
              <>
                Mình cùng hệ thống suy luận toán học <strong>Bayes</strong> sẽ đồng hành giúp bạn tìm hiểu và nhận diện sơ bộ các dấu hiệu sức khỏe tinh thần theo chuẩn <strong>DSM-5</strong>. Đặc biệt, hệ thống sẽ phân biệt rõ stress/kiệt sức công việc thông thường (Burnout) với các rối loạn tâm thần lâm sàng để đảm bảo an toàn tâm lý cho bạn!
              </>
            ) : (
              <>
                Together with our <strong>Bayesian probability model</strong>, I will guide you through exploring mental health risk indicators based on <strong>DSM-5</strong> clinical standards. Crucially, the system clearly distinguishes occupational stress (Burnout) from clinical psychiatric conditions!
              </>
            )}
          </div>
        </div>
      </div>

      {/* Hero Section Card */}
      <div className="bg-white border-2 border-[#CBEAC2] rounded-3xl p-6 md:p-8 shadow-[0_10px_30px_rgba(46,125,50,0.08)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <span className="inline-block bg-[#E3F5DE] text-[#2E7D32] text-xs font-extrabold px-3 py-1 rounded-full border border-[#CBEAC2] uppercase tracking-wide">
              {t('home.badge')}
            </span>
            <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-[#20301F] leading-tight">
              {t('home.title')}
            </h1>
            <p className="text-base text-[#4F6350] leading-relaxed">
              {t('home.subtitle')}
            </p>

            {/* Medical Disclaimer Box */}
            <div className="bg-[#FFFDF5] border-l-4 border-[#FFB238] border-t border-r border-b border-[#F5E8C7] rounded-xl p-4 text-sm text-[#6B5219]">
              <strong>{t('home.disclaimerTitle')}</strong> {t('home.disclaimerBody')}
            </div>

            {/* Sticker CTA Buttons aligned on multiple lines when needed */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
              <button
                onClick={() => onSwitchView('triage')}
                className="btn-sticker btn-sticker-primary text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5"
              >
                <span>{t('home.btnStart')}</span>
              </button>

              <button
                onClick={() => onSwitchView('journal')}
                className="btn-sticker bg-[#FFB238] text-[#20301F] hover:bg-[#FFA000] border-2 border-[#20301F] shadow-[2px_3px_0px_#20301F] font-black text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full flex items-center gap-1.5 transition-transform active:translate-y-0.5"
              >
                <span>📓 {t('nav.journal')}</span>
              </button>

              <button
                onClick={() => onSwitchView('scales-list')}
                className="btn-sticker btn-sticker-secondary text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5"
              >
                <span>{t('home.btnScales')}</span>
              </button>

              <button
                onClick={() => onSwitchView('database')}
                className="btn-sticker btn-sticker-outline text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5"
              >
                <span>{t('home.btnDatabase')}</span>
              </button>
            </div>
          </div>

          {/* Gauge Widget Preview */}
          <div className="md:col-span-4 flex justify-center bg-[#F8FCF7] border border-[#E2EADF] rounded-2xl p-6">
            <Gauge
              value={68}
              label={language === 'vi' ? 'Đồng hồ Thuật toán Bayes' : 'Bayesian Probability Clock'}
              sublabel={language === 'vi' ? '(Đo độ tin cậy tương thích)' : '(Measures posterior likelihood)'}
              color="#4CAF50"
            />
          </div>
        </div>
      </div>

      {/* How It Works 3-Step Section */}
      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-extrabold text-[#20301F]">
          {language === 'vi' ? 'Cách hoạt động của Jabsychologist' : 'How Jabsychologist Works'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border-2 border-[#CBEAC2] rounded-2xl p-5 relative transition-transform hover:-translate-y-1">
            <div className="font-mono text-2xl font-bold text-[#4CAF50] mb-2">01</div>
            <h3 className="font-heading font-extrabold text-lg text-[#20301F] mb-1">
              {language === 'vi' ? 'Khảo sát Sơ bộ & An toàn' : 'Safety & Background Profile'}
            </h3>
            <p className="text-sm text-[#4F6350]">
              {language === 'vi'
                ? 'Kiểm tra thể trạng an toàn tâm lý, điền thông tin độ tuổi, mức độ áp lực công việc (Burnout) và nhóm biểu hiện quan tâm để tạo xác suất ban đầu (Priors).'
                : 'Complete safety gate verification, specify age, work stress (Burnout) level, and target symptom domains to formulate initial prior probabilities.'}
            </p>
          </div>

          <div className="bg-white border-2 border-[#CBEAC2] rounded-2xl p-5 relative transition-transform hover:-translate-y-1">
            <div className="font-mono text-2xl font-bold text-[#4CAF50] mb-2">02</div>
            <h3 className="font-heading font-extrabold text-lg text-[#20301F] mb-1">
              {language === 'vi' ? 'Trắc nghiệm Sàng lọc Bayes' : 'Bayesian Screening Quiz'}
            </h3>
            <p className="text-sm text-[#4F6350]">
              {language === 'vi'
                ? 'Trả lời các câu hỏi chọn lọc thông minh theo thuật toán giảm Entropy, giúp thu hẹp nhanh xác suất tương thích theo chuẩn lâm sàng DSM-5.'
                : 'Answer adaptive questions selected by entropy reduction to dynamically narrow down DSM-5 likelihood probabilities.'}
            </p>
          </div>

          <div className="bg-white border-2 border-[#CBEAC2] rounded-2xl p-5 relative transition-transform hover:-translate-y-1">
            <div className="font-mono text-2xl font-bold text-[#4CAF50] mb-2">03</div>
            <h3 className="font-heading font-extrabold text-lg text-[#20301F] mb-1">
              {language === 'vi' ? 'Nhận Báo cáo & Định hướng' : 'Detailed Report & Guidance'}
            </h3>
            <p className="text-sm text-[#4F6350]">
              {language === 'vi'
                ? 'Xem báo cáo tỉ lệ %, phân tích chi tiết tiêu chí DSM-5, phân biệt stress công việc thông thường và tham khảo định hướng chăm sóc tâm lý.'
                : 'View probability breakdown percentages, detailed DSM-5 diagnostic criteria, work burnout differentiation, and recommended next steps.'}
            </p>
          </div>
        </div>
      </div>

      {/* Tool Limits Box (Sage Deep Theme) */}
      <div className="bg-[#2E7D32] text-white rounded-3xl p-6 md:p-8 shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-heading text-lg font-extrabold text-[#FFE8B8] mb-3">
              {language === 'vi' ? '✓ Có thể giúp bạn:' : '✓ What this tool helps you with:'}
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#FFB238] font-bold">✓</span>
                <span>{language === 'vi' ? 'Hiểu tổng quan các nhóm rối loạn tâm thần theo tiêu chuẩn DSM-5.' : 'Gain a clear overview of DSM-5 mental health disorder classifications.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FFB238] font-bold">✓</span>
                <span>{language === 'vi' ? 'Tự đánh giá sơ bộ mức độ triệu chứng cá nhân qua thuật toán toán học Bayes.' : 'Self-evaluate symptom severity using mathematical Bayesian probability models.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FFB238] font-bold">✓</span>
                <span>{language === 'vi' ? 'Phân biệt stress công việc (Burnout) với bệnh lý tâm thần lâm sàng.' : 'Differentiate ordinary work burnout from clinical mental health conditions.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FFB238] font-bold">✓</span>
                <span>{language === 'vi' ? 'Biết khi nào nên tìm kiếm hỗ trợ từ chuyên gia tâm lý sớm hơn.' : 'Recognize when it is appropriate to seek timely professional mental health care.'}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-extrabold text-[#FF8A80] mb-3">
              {language === 'vi' ? '✕ Không thể thay thế:' : '✕ What this tool CANNOT replace:'}
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#FF8A80] font-bold">✕</span>
                <span>{language === 'vi' ? 'Một buổi thăm khám và đánh giá lâm sàng trực tiếp với bác sĩ tâm thần.' : 'Direct face-to-face clinical evaluation with a licensed psychiatrist or psychologist.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF8A80] font-bold">✕</span>
                <span>{language === 'vi' ? 'Chẩn đoán y khoa chính thức, đơn thuốc hay phác đồ điều trị chuyên khoa.' : 'Formal psychiatric medical diagnosis, prescription medications, or clinical treatment plans.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#FF8A80] font-bold">✕</span>
                <span>{language === 'vi' ? 'Việc loại trừ các nguyên nhân bệnh lý thực thể khác qua xét nghiệm y khoa.' : 'Exclusion of somatic or medical causes via laboratory and physical medical tests.'}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
