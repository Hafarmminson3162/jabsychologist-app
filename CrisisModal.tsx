import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface CrisisModalProps {
  isOpen: boolean;
  onClose: () => void;
  isSafetyGateRedirect?: boolean;
}

export const CrisisModal: React.FC<CrisisModalProps> = ({
  isOpen,
  onClose,
  isSafetyGateRedirect = false
}) => {
  const { language } = useLanguage();
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#20301F]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white border-3 border-[#20301F] rounded-3xl shadow-[6px_8px_0px_#20301F] max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E2EADF]">
          <h2 className="font-heading text-xl font-extrabold text-[#B94436] flex items-center gap-2">
            <span>☎</span>
            <span>{language === 'vi' ? 'Hỗ trợ Khẩn cấp & Khủng hoảng' : 'Crisis & Emergency Support'}</span>
          </h2>
          <button
            onClick={onClose}
            className="text-2xl font-bold text-[#8A9A85] hover:text-[#20301F] leading-none"
          >
            ×
          </button>
        </div>

        {isSafetyGateRedirect && (
          <div className="bg-[#FFFDF5] border-l-4 border-[#FFB238] p-3 rounded-lg mb-4 text-sm text-[#6B5219]">
            <strong>{language === 'vi' ? 'Lời nhắn từ Jabsy:' : 'A note from Jabsy:'}</strong> {language === 'vi'
              ? 'An toàn tâm lý của bạn là ưu tiên cao nhất. Nếu bạn đang cảm thấy không sẵn sàng hoặc quá mệt mỏi với bài trắc nghiệm chi tiết, bạn không cần cố gắng tiếp tục. Hãy lắng nghe bản thân và tham khảo các đường dây hỗ trợ dưới đây.'
              : 'Your emotional safety is our highest priority. If you feel overwhelmed or exhausted, there is no pressure to complete the detailed assessment. Listen to yourself and consider contacting the crisis lines below.'}
          </div>
        )}

        <div className="bg-[#FBEAE6] border-2 border-[#B94436] rounded-2xl p-5 text-[#B94436]">
          <p className="font-bold mb-2">
            {language === 'vi'
              ? 'Nếu bạn hoặc ai đó đang trải qua ý nghĩ tự hại, kiệt sức tột cùng hoặc suy sụp tinh thần nghiêm trọng:'
              : 'If you or someone you know is experiencing thoughts of self-harm, severe crisis, or mental exhaustion:'}
          </p>
          <p className="text-sm text-[#7A281E] mb-4">
            {language === 'vi'
              ? 'Hãy liên hệ ngay lập tức với các đường dây nóng hỗ trợ tâm lý & y tế khẩn cấp 24/7 dưới đây (hoàn toàn bảo mật):'
              : 'Please reach out immediately to 24/7 confidential emergency mental health helplines:'}
          </p>

          <div className="space-y-3">
            <div className="bg-white/90 p-3.5 rounded-xl border-2 border-[#B94436]/40 shadow-sm space-y-2">
              <div>
                <div className="text-xs font-bold text-[#20301F]">
                  {language === 'vi' ? 'Hotline Ngày Mai' : 'Ngay Mai Mental Health Helpline (Vietnam)'}
                </div>
                <div className="text-[11px] text-[#55201A] mt-0.5 leading-snug">
                  {language === 'vi' ? 'Chuyên hỗ trợ người trẻ và cộng đồng gặp vấn đề về trầm cảm, căng thẳng.' : 'Free depression & psychological support hotline.'}
                </div>
              </div>
              <div className="pt-2 border-t border-[#B94436]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-lg sm:text-xl font-black text-[#B94436] whitespace-nowrap">
                  📞 096 306 1414
                </span>
                <a
                  href="tel:0963061414"
                  className="w-full sm:w-auto text-center text-xs bg-[#B94436] text-white px-3.5 py-2 rounded-lg font-bold hover:bg-[#A0352A] transition-colors"
                >
                  {language === 'vi' ? 'Gọi ngay 096 306 1414' : 'Call 096 306 1414'}
                </a>
              </div>
            </div>

            <div className="bg-white/90 p-3.5 rounded-xl border-2 border-[#B94436]/40 shadow-sm space-y-2">
              <div>
                <div className="text-xs font-bold text-[#20301F]">
                  {language === 'vi' ? 'Viện Sức khỏe Tâm thần — Bệnh viện Bạch Mai' : 'National Institute of Mental Health — Bach Mai Hospital'}
                </div>
                <div className="text-[11px] text-[#55201A] mt-0.5 leading-snug">
                  {language === 'vi' ? 'Hỗ trợ chuyên khoa sâu về sức khỏe tâm thần và can thiệp khủng hoảng.' : 'In-depth psychiatric crisis consultation and emergency medical intervention.'}
                </div>
              </div>
              <div className="pt-2 border-t border-[#B94436]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-lg sm:text-xl font-black text-[#B94436] whitespace-nowrap">
                  🏥 0984 104 115
                </span>
                <a
                  href="tel:0984104115"
                  className="w-full sm:w-auto text-center text-xs bg-[#B94436] text-white px-3.5 py-2 rounded-lg font-bold hover:bg-[#A0352A] transition-colors"
                >
                  {language === 'vi' ? 'Gọi ngay 0984 104 115' : 'Call 0984 104 115'}
                </a>
              </div>
            </div>

            <div className="bg-white/90 p-3.5 rounded-xl border-2 border-[#B94436]/40 shadow-sm space-y-2">
              <div>
                <div className="text-xs font-bold text-[#20301F]">
                  {language === 'vi' ? 'Tổng đài Hỗ trợ Tâm lý - Xã hội Khẩn cấp' : 'Emergency Psychosocial Support Line'}
                </div>
                <div className="text-[11px] text-[#55201A] mt-0.5 leading-snug">
                  {language === 'vi' ? 'Tiếp nhận và tư vấn giải tỏa khủng hoảng tinh thần khẩn cấp.' : 'Emergency emotional crisis relief and guidance.'}
                </div>
              </div>
              <div className="pt-2 border-t border-[#B94436]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-lg sm:text-xl font-black text-[#B94436] whitespace-nowrap">
                  ☎ 1900 636 446
                </span>
                <a
                  href="tel:1900636446"
                  className="w-full sm:w-auto text-center text-xs bg-[#B94436] text-white px-3.5 py-2 rounded-lg font-bold hover:bg-[#A0352A] transition-colors"
                >
                  {language === 'vi' ? 'Gọi ngay 1900 636 446' : 'Call 1900 636 446'}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="bg-white/90 p-3 rounded-xl border border-[#B94436]/30 flex flex-col justify-between gap-2">
                <div>
                  <div className="font-mono text-base sm:text-lg font-black text-[#B94436]">
                    📞 111
                  </div>
                  <div className="text-[11px] font-bold text-[#20301F] mt-0.5">
                    {language === 'vi' ? 'Tổng đài Quốc gia Bảo vệ Trẻ em' : 'National Child Protection Hotline'}
                  </div>
                </div>
                <a
                  href="tel:111"
                  className="w-full text-center text-xs bg-[#B94436] text-white px-2.5 py-1.5 rounded-lg font-bold hover:bg-[#A0352A] transition-colors block"
                >
                  {language === 'vi' ? 'Gọi 111' : 'Call 111'}
                </a>
              </div>

              <div className="bg-white/90 p-3 rounded-xl border border-[#B94436]/30 flex flex-col justify-between gap-2">
                <div>
                  <div className="font-mono text-base sm:text-lg font-black text-[#B94436]">
                    🚑 115
                  </div>
                  <div className="text-[11px] font-bold text-[#20301F] mt-0.5">
                    {language === 'vi' ? 'Cấp cứu Y tế Toàn quốc 24/7' : 'National Medical Emergency 24/7'}
                  </div>
                </div>
                <a
                  href="tel:115"
                  className="w-full text-center text-xs bg-[#B94436] text-white px-2.5 py-1.5 rounded-lg font-bold hover:bg-[#A0352A] transition-colors block"
                >
                  {language === 'vi' ? 'Gọi 115' : 'Call 115'}
                </a>
              </div>
            </div>
          </div>

          <p className="text-xs mt-4 text-[#7A281E] text-center font-medium">
            {language === 'vi'
              ? 'Bạn không cô đơn. Hãy chia sẻ với người thân, bạn bè hoặc đến cơ sở y tế gần nhất ngay hôm nay.'
              : 'You are not alone. Please reach out to trusted loved ones, healthcare professionals, or nearest medical facility.'}
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="btn-sticker btn-sticker-outline text-sm"
          >
            {language === 'vi' ? 'Đóng cửa sổ này' : 'Close Window'}
          </button>
        </div>
      </div>
    </div>
  );
};

