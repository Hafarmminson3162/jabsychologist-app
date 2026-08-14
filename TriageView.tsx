import React, { useState } from 'react';
import { DomainType, GenderType, MedicationType, SafetyGateStatus, UserProfile, WorkStressType } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface TriageViewProps {
  onStartQuiz: (profile: UserProfile) => void;
  onCancel: () => void;
  onOpenCrisisModal: () => void;
}

const ALL_DOMAINS_VI: { id: DomainType; label: string; desc: string; icon: string }[] = [
  { id: 'mood', label: 'Cảm xúc & Khí sắc', desc: 'Trầm buồn, mất hứng thú, khóc lóc, hưng phấn bất thường', icon: '❤️' },
  { id: 'anxiety', label: 'Lo âu & Sợ hãi', desc: 'Hoảng sợ đột ngột, lo lắng triền miên, bồn chồn', icon: '⚡' },
  { id: 'cognition', label: 'Tư duy & Nhận thức', desc: 'Sự tập trung, suy nghĩ ám ảnh, quên lãng, giải thể', icon: '🧠' },
  { id: 'perception', label: 'Tri giác & Ảo giác', desc: 'Ảo thanh, ảo thị, nghe tiếng nói, hoang tưởng', icon: '👁️' },
  { id: 'behavior', label: 'Hành vi & Cưỡng chế', desc: 'Rửa tay liên tục, kiểm tra, bốc đồng, tăng động', icon: '🏃' },
  { id: 'body', label: 'Cơ thể & Somatic', desc: 'Đau đớn thể chất không rõ nguyên nhân, mệt mỏi rã rời', icon: '🌙' },
  { id: 'trauma', label: 'Sang chấn & PTSD', desc: 'Ác mộng, hồi tưởng flashback, né tránh ký ức đau buồn', icon: '🩹' },
  { id: 'sleep', label: 'Giấc ngủ & Nhịp sinh học', desc: 'Mất ngủ, khó vào giấc, thức giấc sớm, ngủ quá nhiều', icon: '💤' },
  { id: 'substance', label: 'Thói quen & Chất', desc: 'Rượu, thuốc ngủ, cà phê, chất kích thích, cờ bạc', icon: '🍷' }
];

const ALL_DOMAINS_EN: { id: DomainType; label: string; desc: string; icon: string }[] = [
  { id: 'mood', label: 'Mood & Affect', desc: 'Depressed mood, loss of interest, tearfulness, elevated mood', icon: '❤️' },
  { id: 'anxiety', label: 'Anxiety & Fear', desc: 'Sudden panic, persistent worrying, restlessness', icon: '⚡' },
  { id: 'cognition', label: 'Cognition & Focus', desc: 'Concentration difficulty, intrusive thoughts, memory issues', icon: '🧠' },
  { id: 'perception', label: 'Perception & Psychosis', desc: 'Auditory/visual hallucinations, persecutory beliefs', icon: '👁️' },
  { id: 'behavior', label: 'Behavior & Rituals', desc: 'Compulsive checking, rituals, impulsivity, hyperactivity', icon: '🏃' },
  { id: 'body', label: 'Somatic & Body', desc: 'Unexplained bodily pain, chronic physical fatigue', icon: '🌙' },
  { id: 'trauma', label: 'Trauma & PTSD', desc: 'Nightmares, traumatic flashbacks, avoidance of triggers', icon: '🩹' },
  { id: 'sleep', label: 'Sleep & Circadian', desc: 'Insomnia, sleep onset issues, early waking, hypersomnia', icon: '💤' },
  { id: 'substance', label: 'Substances & Habits', desc: 'Alcohol, sedatives, stimulants, gambling behaviors', icon: '🍷' }
];

export const TriageView: React.FC<TriageViewProps> = ({
  onStartQuiz,
  onCancel,
  onOpenCrisisModal
}) => {
  const { language, t } = useLanguage();
  const [name, setName] = useState('');
  const [ageStr, setAgeStr] = useState<string>('25');
  const [gender, setGender] = useState<GenderType>('female');
  const [workStress, setWorkStress] = useState<WorkStressType>('normal');
  const [medication, setMedication] = useState<MedicationType>('none');
  const [safetyGate, setSafetyGate] = useState<SafetyGateStatus>('ready');
  const [selectedDomains, setSelectedDomains] = useState<DomainType[]>(['mood', 'anxiety', 'sleep']);

  const allDomains = language === 'vi' ? ALL_DOMAINS_VI : ALL_DOMAINS_EN;

  const numAge = parseInt(ageStr, 10);
  let ageError = '';
  if (ageStr.trim() === '') {
    ageError = language === 'vi' ? 'Vui lòng nhập độ tuổi (từ 10 đến 99 tuổi).' : 'Please enter your age (10 to 99).';
  } else if (isNaN(numAge) || numAge < 10) {
    ageError = language === 'vi' ? 'Bạn còn quá bé' : 'You are too young';
  } else if (numAge >= 100) {
    ageError = language === 'vi' ? 'Bạn quá già' : 'You are too old';
  }

  const handleToggleDomain = (domainId: DomainType) => {
    setSelectedDomains(prev =>
      prev.includes(domainId)
        ? prev.filter(id => id !== domainId)
        : [...prev, domainId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (safetyGate === 'not_ready') {
      onOpenCrisisModal();
      return;
    }

    if (ageError) {
      return;
    }

    const profile: UserProfile = {
      name: name.trim() || (language === 'vi' ? 'Bạn' : 'Friend'),
      age: numAge,
      gender,
      workStress,
      medication,
      safetyGate,
      domains: selectedDomains.length > 0 ? selectedDomains : ['mood', 'anxiety']
    };

    onStartQuiz(profile);
  };

  return (
    <div className="bg-white border-2 border-[#CBEAC2] rounded-3xl p-6 md:p-8 shadow-[0_10px_30px_rgba(46,125,50,0.08)] animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6 pb-4 border-b border-[#E2EADF]">
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-[#2E7D32] flex items-center gap-2">
            <span>🧩</span>
            <span>{language === 'vi' ? 'Bước 1: Khảo sát Sơ bộ Sàng lọc DSM-5' : 'Step 1: Preliminary DSM-5 Screening Triage'}</span>
          </h1>
          <p className="text-sm text-[#4F6350] mt-1">
            {language === 'vi'
              ? 'Thông tin giúp thuật toán tính toán xác suất ưu tiên ban đầu (Priors) phù hợp nhất với độ tuổi và bối cảnh áp lực của bạn.'
              : 'This background profile establishes informed initial prior probabilities based on age, work context, and symptom domains.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm font-bold text-[#8A9A85] hover:text-[#20301F]"
        >
          ← {language === 'vi' ? 'Quay lại Trang chủ' : 'Back to Home'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Psychological Safety Gate Card */}
        <div className="bg-[#FFFDF5] border-2 border-[#FFB238] rounded-2xl p-5">
          <label className="block font-heading font-extrabold text-base text-[#20301F] mb-2">
            🛡️ {language === 'vi' ? 'Kiểm tra An toàn Tâm lý (Psychological Safety Gate):' : 'Psychological Safety Gate Check:'}
          </label>
          <p className="text-sm text-[#6B5219] mb-3">
            {language === 'vi'
              ? 'Bạn có cảm thấy thể trạng và tinh thần hiện tại đủ ổn định để thực hiện các câu hỏi khảo sát lâm sàng chi tiết không?'
              : 'Do you feel mentally and emotionally stable enough right now to complete detailed clinical questions?'}
          </p>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer bg-white px-4 py-2.5 rounded-xl border border-[#CBEAC2] font-bold text-sm text-[#2E7D32]">
              <input
                type="radio"
                name="safetyGate"
                checked={safetyGate === 'ready'}
                onChange={() => setSafetyGate('ready')}
                className="w-4 h-4 accent-[#2E7D32]"
              />
              <span>{language === 'vi' ? 'Sẵn sàng tham gia khảo sát chi tiết' : 'Ready to participate in detailed screening'}</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer bg-white px-4 py-2.5 rounded-xl border border-[#B94436]/40 font-bold text-sm text-[#B94436]">
              <input
                type="radio"
                name="safetyGate"
                checked={safetyGate === 'not_ready'}
                onChange={() => setSafetyGate('not_ready')}
                className="w-4 h-4 accent-[#B94436]"
              />
              <span>{language === 'vi' ? 'Không sẵn sàng / Hiện đang kiệt sức' : 'Not ready / Currently overwhelmed'}</span>
            </label>
          </div>

          {safetyGate === 'not_ready' && (
            <div className="mt-3 p-3 bg-[#FBEAE6] border border-[#B94436] rounded-xl text-xs text-[#B94436] font-medium flex items-center justify-between flex-wrap gap-2">
              <span>{language === 'vi' ? '⚠️ Hệ thống sẽ dừng bài khảo sát và hiển thị số hỗ trợ tâm lý chuyên sâu cho bạn.' : '⚠️ The system will pause the quiz and present emergency crisis helplines immediately.'}</span>
              <button
                type="button"
                onClick={onOpenCrisisModal}
                className="bg-[#B94436] text-white px-3 py-1 rounded-lg font-bold text-xs hover:bg-[#A0352A]"
              >
                {language === 'vi' ? 'Xem số Hỗ trợ Khẩn cấp ngay' : 'View Crisis Helplines Now'}
              </button>
            </div>
          )}
        </div>

        {/* Demographics & Stress Profile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-bold text-sm text-[#20301F] mb-1.5">
              {language === 'vi' ? 'Tên hoặc Biệt danh (Tùy chọn):' : 'Name or Nickname (Optional):'}
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder={language === 'vi' ? 'Ví dụ: Bạn Vô Danh' : 'e.g. Alex'}
              className="w-full px-4 py-3 border-2 border-[#CBEAC2] rounded-xl font-body text-sm focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/20"
            />
          </div>

          <div>
            <label className="block font-bold text-sm text-[#20301F] mb-1.5">
              {language === 'vi' ? 'Độ tuổi của bạn:' : 'Your Age:'}
            </label>
            <input
              type="number"
              value={ageStr}
              onChange={e => setAgeStr(e.target.value)}
              placeholder={language === 'vi' ? 'Ví dụ: 25' : 'e.g. 25'}
              className={`w-full px-4 py-3 border-2 rounded-xl font-body text-sm focus:outline-none focus:ring-2 ${
                ageError
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200 bg-red-50/40'
                  : 'border-[#CBEAC2] focus:border-[#4CAF50] focus:ring-[#4CAF50]/20'
              }`}
            />
            {ageError && (
              <p className="mt-1.5 text-xs font-bold text-red-600 flex items-center gap-1">
                <span>⚠️</span>
                <span>{ageError}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block font-bold text-sm text-[#20301F] mb-1.5">
              {language === 'vi' ? 'Giới tính sinh học:' : 'Biological Sex:'}
            </label>
            <select
              value={gender}
              onChange={e => setGender(e.target.value as GenderType)}
              className="w-full px-4 py-3 border-2 border-[#CBEAC2] rounded-xl font-body text-sm focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/20 bg-white"
            >
              <option value="female">{language === 'vi' ? 'Nữ' : 'Female'}</option>
              <option value="male">{language === 'vi' ? 'Nam' : 'Male'}</option>
              <option value="other">{language === 'vi' ? 'Khác / Không xác định' : 'Other / Non-binary'}</option>
              <option value="prefer_not_to_say">{language === 'vi' ? 'Không muốn tiết lộ' : 'Prefer not to say'}</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-sm text-[#20301F] mb-1.5">
              {language === 'vi' ? 'Mức độ Căng thẳng / Áp lực Công việc & Học tập:' : 'Workplace / Academic Stress Level:'}
            </label>
            <select
              value={workStress}
              onChange={e => setWorkStress(e.target.value as WorkStressType)}
              className="w-full px-4 py-3 border-2 border-[#CBEAC2] rounded-xl font-body text-sm focus:outline-none focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/20 bg-white"
            >
              <option value="normal">{language === 'vi' ? 'Bình thường / Ít áp lực công việc' : 'Normal / Low Work Stress'}</option>
              <option value="high">{language === 'vi' ? 'Cao / Thường xuyên tăng ca làm thêm giờ' : 'High / Frequent Overtime & Deadlines'}</option>
              <option value="severe_burnout">{language === 'vi' ? 'Rất cao / Kiệt sức nghề nghiệp kéo dài (Burnout)' : 'Severe / Prolonged Occupational Burnout'}</option>
            </select>
          </div>
        </div>

        {/* Medication Status */}
        <div>
          <label className="block font-bold text-sm text-[#20301F] mb-2">
            {language === 'vi' ? 'Tình trạng sức khỏe chung & Sử dụng thuốc hiện tại:' : 'Current Medical Health & Medication Status:'}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label
              onClick={() => setMedication('none')}
              className={`flex items-center gap-2.5 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                medication === 'none'
                  ? 'bg-[#E3F5DE] border-[#4CAF50] text-[#2E7D32] font-bold'
                  : 'bg-[#F8FCF7] border-[#E2EADF] text-[#4F6350] hover:border-[#CBEAC2]'
              }`}
            >
              <input
                type="radio"
                name="medication"
                checked={medication === 'none'}
                onChange={() => setMedication('none')}
                className="accent-[#2E7D32]"
              />
              <span className="text-sm">{language === 'vi' ? 'Bình thường / Không uống thuốc' : 'Normal / No Medications'}</span>
            </label>

            <label
              onClick={() => setMedication('psychiatric')}
              className={`flex items-center gap-2.5 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                medication === 'psychiatric'
                  ? 'bg-[#E3F5DE] border-[#4CAF50] text-[#2E7D32] font-bold'
                  : 'bg-[#F8FCF7] border-[#E2EADF] text-[#4F6350] hover:border-[#CBEAC2]'
              }`}
            >
              <input
                type="radio"
                name="medication"
                checked={medication === 'psychiatric'}
                onChange={() => setMedication('psychiatric')}
                className="accent-[#2E7D32]"
              />
              <span className="text-sm">{language === 'vi' ? 'Đang uống thuốc Tâm thần / An thần' : 'Taking Psychiatric Medications'}</span>
            </label>

            <label
              onClick={() => setMedication('somatic')}
              className={`flex items-center gap-2.5 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                medication === 'somatic'
                  ? 'bg-[#E3F5DE] border-[#4CAF50] text-[#2E7D32] font-bold'
                  : 'bg-[#F8FCF7] border-[#E2EADF] text-[#4F6350] hover:border-[#CBEAC2]'
              }`}
            >
              <input
                type="radio"
                name="medication"
                checked={medication === 'somatic'}
                onChange={() => setMedication('somatic')}
                className="accent-[#2E7D32]"
              />
              <span className="text-sm">{language === 'vi' ? 'Đang điều trị Bệnh cơ thể mạn tính' : 'Treating Chronic Somatic Conditions'}</span>
            </label>
          </div>
        </div>

        {/* Multi-domain checkable grid */}
        <div>
          <label className="block font-bold text-sm text-[#20301F] mb-1">
            {language === 'vi' ? 'Chọn các nhóm biểu hiện bạn đang quan tâm hoặc gặp phải (Có thể chọn nhiều):' : 'Select symptom domains of interest or concern (Select multiple):'}
          </label>
          <p className="text-xs text-[#8A9A85] mb-3">
            {language === 'vi'
              ? 'Hệ thống sẽ ưu tiên chọn lọc các câu hỏi DSM-5 trong những lĩnh vực bạn chọn ở lượt đầu tiên.'
              : 'The Bayesian engine will prioritize DSM-5 questions from these domains in initial steps.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {allDomains.map(domain => {
              const isChecked = selectedDomains.includes(domain.id);
              return (
                <div
                  key={domain.id}
                  onClick={() => handleToggleDomain(domain.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                    isChecked
                      ? 'bg-[#EBF8E8] border-[#4CAF50] shadow-sm'
                      : 'bg-[#F8FCF7] border-[#E2EADF] hover:border-[#CBEAC2]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    className="w-4 h-4 mt-0.5 accent-[#2E7D32]"
                  />
                  <div>
                    <div className="font-bold text-sm text-[#20301F] flex items-center gap-1.5">
                      <span>{domain.icon}</span>
                      <span>{domain.label}</span>
                    </div>
                    <div className="text-xs text-[#4F6350] mt-0.5 leading-snug">
                      {domain.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-4 flex flex-wrap items-center justify-between sm:justify-end gap-2.5 sm:gap-3 border-t border-[#E2EADF]">
          <button
            type="button"
            onClick={onCancel}
            className="btn-sticker btn-sticker-outline text-xs sm:text-sm px-4 py-2 sm:py-2.5"
          >
            ← {language === 'vi' ? 'Quay lại' : 'Back'}
          </button>
          <button
            type="submit"
            className="btn-sticker btn-sticker-primary text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5"
          >
            <span>{language === 'vi' ? 'Bắt đầu khảo sát →' : 'Start Screening →'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

