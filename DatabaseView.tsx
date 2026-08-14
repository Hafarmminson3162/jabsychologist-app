import React, { useState } from 'react';
import { DSM5_DISORDERS } from '../data/disorders';
import { ViewType, Disorder } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface DatabaseViewProps {
  onSwitchView: (view: ViewType) => void;
}

export const DatabaseView: React.FC<DatabaseViewProps> = ({ onSwitchView }) => {
  const { language, t, getLocalizedDisorder } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeAccordionId, setActiveAccordionId] = useState<string | null>('normal_occupational_stress');

  const localizedDisorders = DSM5_DISORDERS.map((d: Disorder) => getLocalizedDisorder(d));

  const filteredDisorders = localizedDisorders.filter((d: Disorder) => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return true;
    return (
      d.name.toLowerCase().includes(query) ||
      d.code.toLowerCase().includes(query) ||
      d.category.toLowerCase().includes(query) ||
      d.clinicalDescription.toLowerCase().includes(query)
    );
  });

  const handleToggle = (id: string) => {
    setActiveAccordionId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Card Header */}
      <div className="bg-white border-2 border-[#CBEAC2] rounded-3xl p-6 md:p-8 shadow-[0_10px_30px_rgba(46,125,50,0.08)]">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-[#2E7D32] flex items-center gap-2">
            <span>📚</span>
            <span>{language === 'vi' ? 'Giải thích & Danh mục Chẩn đoán DSM-5' : 'DSM-5 Diagnostic Directory & Criteria'}</span>
          </h1>
          <button
            onClick={() => onSwitchView('home')}
            className="text-sm font-bold text-[#8A9A85] hover:text-[#20301F]"
          >
            ← {language === 'vi' ? 'Quay lại Trang chủ' : 'Back to Home'}
          </button>
        </div>

        <p className="text-sm md:text-base text-[#4F6350] mb-6">
          {language === 'vi'
            ? 'Tra cứu tiêu chuẩn chẩn đoán, mã DSM-5 / ICD-10 và cách phân biệt các nhóm rối loạn tâm thần với stress công việc thông thường (Burnout).'
            : 'Search diagnostic criteria, DSM-5 codes, and differential guidance distinguishing clinical disorders from normal workplace stress (Burnout).'}
        </p>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder={language === 'vi' ? '🔍 Tìm kiếm theo tên bệnh, mã DSM-5 hoặc từ khóa triệu chứng...' : '🔍 Search by disorder name, DSM-5 code, or symptom keyword...'}
            className="w-full px-4 py-3.5 border-2 border-[#CBEAC2] rounded-2xl font-body text-sm md:text-base focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/20 bg-white"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold bg-[#E2EADF] text-[#4F6350] px-2.5 py-1 rounded-full hover:bg-[#CBEAC2]"
            >
              {language === 'vi' ? 'Xóa' : 'Clear'}
            </button>
          )}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredDisorders.length === 0 ? (
          <div className="bg-white border-2 border-[#CBEAC2] rounded-2xl p-8 text-center text-[#8A9A85]">
            {language === 'vi' ? `Không tìm thấy rối loạn nào khớp với từ khóa "${searchTerm}".` : `No disorders found matching "${searchTerm}".`}
          </div>
        ) : (
          filteredDisorders.map(d => {
            const isOpen = activeAccordionId === d.id;
            return (
              <div
                key={d.id}
                className="bg-white border-2 border-[#CBEAC2] rounded-2xl overflow-hidden transition-all shadow-sm"
              >
                {/* Accordion Header */}
                <div
                  onClick={() => handleToggle(d.id)}
                  className={`p-4 md:p-5 flex items-center justify-between cursor-pointer select-none transition-colors ${
                    isOpen ? 'bg-[#E3F5DE]' : 'bg-white hover:bg-[#F8FCF7]'
                  }`}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-heading font-extrabold text-base md:text-lg text-[#20301F]">
                      {d.name}
                    </span>
                    <span className="font-mono text-xs font-bold bg-[#E2EADF] text-[#4F6350] px-2.5 py-0.5 rounded-full">
                      {d.code}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-xl font-bold text-[#2E7D32] transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    ＋
                  </span>
                </div>

                {/* Accordion Content */}
                {isOpen && (
                  <div className="p-5 border-t border-[#CBEAC2] space-y-4 text-sm md:text-base text-[#20301F] bg-white animate-fade-in">
                    <div>
                      <span className="font-bold text-xs uppercase tracking-wider text-[#8A9A85] block mb-0.5">
                        {language === 'vi' ? 'Phân loại Nhóm DSM-5' : 'DSM-5 Category'}
                      </span>
                      <div className="font-semibold text-[#2E7D32]">
                        {d.category}
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-xs uppercase tracking-wider text-[#8A9A85] block mb-0.5">
                        {language === 'vi' ? 'Mô tả lâm sàng' : 'Clinical Description'}
                      </span>
                      <p className="leading-relaxed">{d.clinicalDescription}</p>
                    </div>

                    <div className="bg-[#FFFDF5] border border-[#FFB238] rounded-xl p-4">
                      <span className="font-bold text-xs uppercase tracking-wider text-[#B94436] block mb-1">
                        💡 {language === 'vi' ? 'Phân biệt với Stress thông thường (Burnout vs Bệnh lý)' : 'Differentiation from Normal Stress (Burnout vs Clinical)'}
                      </span>
                      <p className="text-sm text-[#6B5219] leading-relaxed">
                        {d.differentiationFromNormalStress}
                      </p>
                    </div>

                    <div>
                      <span className="font-bold text-xs uppercase tracking-wider text-[#8A9A85] block mb-1">
                        {language === 'vi' ? 'Tiêu chuẩn DSM-5 tóm tắt (tham khảo giáo dục)' : 'Summary DSM-5 Criteria (Educational Reference)'}
                      </span>
                      <ul className="space-y-1.5 list-disc list-inside ml-4 text-sm text-[#4F6350]">
                        {d.dsm5CriteriaSummary.map((crit, idx) => (
                          <li key={idx}>{crit}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-[#E2EADF] text-xs text-[#8A9A85] italic">
                      * {language === 'vi' ? 'Mô tả tổng quan mang tính giáo dục — không dùng để tự chẩn đoán y khoa.' : 'Educational reference summary only — not for medical self-diagnosis.'}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

