import React, { useState, useEffect, useRef } from 'react';
import { Plus, Sparkles, Calendar, Heart, Brain, Trash2, TrendingUp, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { JournalEntry, AiJournalAnalysis } from '../types';

const STORAGE_KEY = 'jabsychologist_ai_journal_entries';
const ANALYSIS_STORAGE_KEY = 'jabsychologist_ai_journal_analysis';

const COMMON_SYMPTOMS_VI = [
  'Mất ngủ',
  'Lo âu',
  'Mệt mỏi',
  'Đau đầu / Nặng đầu',
  'Mất tập trung',
  'Hồi hộp / Tim đập nhanh',
  'Buồn bã / Hụt hẫng',
  'Căng thẳng công việc',
  'Mất hứng thú (Anhedonia)',
  'Dễ cáu gắt',
  'Ăn uống bất thường',
];

const COMMON_SYMPTOMS_EN = [
  'Insomnia',
  'Anxiety',
  'Fatigue',
  'Headache / Heavy head',
  'Low concentration',
  'Palpitations / Rapid heartbeat',
  'Sadness / Hopelessness',
  'Workplace stress',
  'Loss of interest (Anhedonia)',
  'Irritability',
  'Appetite changes',
];

export const JournalView: React.FC = () => {
  const { language, t } = useLanguage();
  const commonSymptoms = language === 'vi' ? COMMON_SYMPTOMS_VI : COMMON_SYMPTOMS_EN;

  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error("Error loading journal entries:", e);
    }
    return [];
  });

  const [aiAnalysis, setAiAnalysis] = useState<AiJournalAnalysis | null>(() => {
    try {
      const saved = localStorage.getItem(ANALYSIS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Error loading AI analysis:", e);
    }
    return null;
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  const handleOpenForm = () => {
    setIsFormOpen(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [moodScore, setMoodScore] = useState<number>(3);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch (e) {
      console.error("Error saving entries:", e);
    }
  }, [entries]);

  useEffect(() => {
    if (aiAnalysis) {
      try {
        localStorage.setItem(ANALYSIS_STORAGE_KEY, JSON.stringify(aiAnalysis));
      } catch (e) {
        console.error("Error saving AI analysis:", e);
      }
    }
  }, [aiAnalysis]);

  const handleToggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      title: title.trim(),
      content: content.trim(),
      moodScore,
      symptoms: selectedSymptoms,
    };

    setEntries([newEntry, ...entries]);
    setTitle('');
    setContent('');
    setMoodScore(3);
    setSelectedSymptoms([]);
    setIsFormOpen(false);
  };

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleDeleteEntry = (id: string) => {
    const updated = entries.filter((e) => e.id !== id);
    setEntries(updated);
    setDeleteConfirmId(null);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Error saving entries:", e);
    }
  };

  const handleRunAiAnalysis = async () => {
    if (entries.length === 0) return;
    setAnalyzing(true);
    setAnalysisError(null);

    try {
      const customKey = localStorage.getItem('jabsy_custom_gemini_api_key') || undefined;
      const response = await fetch('/api/ai/journal-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entries,
          language,
          customApiKey: customKey,
        }),
      });

      const data = await response.json();
      if (data.analysis) {
        setAiAnalysis(data.analysis);
      } else if (!response.ok) {
        throw new Error(data.details || data.error || 'AI analysis service error');
      }
    } catch (err: any) {
      console.error("Journal analysis error:", err);
      setAnalysisError(
        (language === 'vi' ? 'Không thể kết nối dịch vụ AI: ' : 'AI service unavailable: ') +
        (err?.message || '')
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const getMoodEmoji = (score: number) => {
    switch (score) {
      case 1: return { emoji: '😫', label: t('journal.mood1'), bg: 'bg-red-100 text-red-800 border-red-300' };
      case 2: return { emoji: '😟', label: t('journal.mood2'), bg: 'bg-orange-100 text-orange-800 border-orange-300' };
      case 3: return { emoji: '😐', label: t('journal.mood3'), bg: 'bg-yellow-100 text-yellow-800 border-yellow-300' };
      case 4: return { emoji: '🙂', label: t('journal.mood4'), bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 5: return { emoji: '😄', label: t('journal.mood5'), bg: 'bg-green-100 text-green-800 border-green-300' };
      default: return { emoji: '😐', label: t('journal.mood3'), bg: 'bg-gray-100 text-gray-800 border-gray-300' };
    }
  };

  const avgMood = entries.length > 0
    ? (entries.reduce((acc, e) => acc + e.moodScore, 0) / entries.length).toFixed(1)
    : '0';

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-6 space-y-6 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white p-5 sm:p-6 rounded-3xl shadow-lg border-2 border-[#FFB238] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="bg-[#E3F5DE] text-[#20301F] text-xs font-black px-2.5 py-0.5 rounded-full border border-[#FFB238]">
              🧠 AI Powered
            </span>
            <span className="text-xs text-[#FFE8B8] font-bold">DSM-5 Symptom Tracker</span>
          </div>
          <h1 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-[#FFE8B8]">
            {t('journal.title')}
          </h1>
          <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-xl leading-relaxed">
            {t('journal.subtitle')}
          </p>
        </div>

        <button
          onClick={() => (isFormOpen ? setIsFormOpen(false) : handleOpenForm())}
          className="bg-[#FFB238] hover:bg-[#FFA000] text-[#20301F] font-black px-4 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95 flex-shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>{t('journal.newEntry')}</span>
        </button>
      </div>

      {/* Entry Creation Form Modal / Card */}
      {isFormOpen && (
        <form ref={formRef} onSubmit={handleSaveEntry} className="bg-white p-5 sm:p-6 rounded-3xl border-2 border-[#2E7D32] shadow-xl space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between border-b pb-3 border-gray-100">
            <h3 className="font-heading font-extrabold text-lg text-[#20301F] flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#2E7D32]" />
              <span>{t('journal.formTitle')}</span>
            </h3>
            <span className="text-xs font-bold text-gray-500">
              {new Date().toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US')}
            </span>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-[#20301F] mb-1">
              {t('journal.entryTitleLabel')} *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('journal.entryTitlePlaceholder')}
              className="w-full bg-[#F9FBF8] border border-gray-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#2E7D32] text-[#20301F]"
            />
          </div>

          {/* Mood Selector */}
          <div>
            <label className="block text-xs font-extrabold text-[#20301F] mb-2">
              {t('journal.moodLabel')}
            </label>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {[1, 2, 3, 4, 5].map((score) => {
                const info = getMoodEmoji(score);
                const isSelected = moodScore === score;
                return (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setMoodScore(score)}
                    className={`p-2 rounded-2xl border text-center transition-all ${
                      isSelected
                        ? 'bg-[#E3F5DE] border-[#2E7D32] border-2 shadow-xs scale-105 font-bold'
                        : 'bg-white border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="text-2xl">{info.emoji}</div>
                    <div className="text-[10px] sm:text-xs text-[#20301F] mt-1 font-semibold leading-tight">
                      {info.label.split(' ')[0]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Symptom Tag Selector */}
          <div>
            <label className="block text-xs font-extrabold text-[#20301F] mb-2">
              {t('journal.symptomsLabel')}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {commonSymptoms.map((symptom) => {
                const isChecked = selectedSymptoms.includes(symptom);
                return (
                  <button
                    key={symptom}
                    type="button"
                    onClick={() => handleToggleSymptom(symptom)}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all border ${
                      isChecked
                        ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-2xs'
                        : 'bg-[#F5F5F5] text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {isChecked ? '✓ ' : '+ '}{symptom}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content TextArea */}
          <div>
            <label className="block text-xs font-extrabold text-[#20301F] mb-1">
              {t('journal.contentLabel')} *
            </label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t('journal.contentPlaceholder')}
              className="w-full bg-[#F9FBF8] border border-gray-300 rounded-xl p-3 text-xs sm:text-sm focus:outline-none focus:border-[#2E7D32] text-[#20301F]"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100"
            >
              {t('journal.cancelBtn')}
            </button>
            <button
              type="submit"
              className="bg-[#2E7D32] hover:bg-[#246328] text-white font-extrabold px-5 py-2 rounded-xl text-xs sm:text-sm shadow-md transition-transform active:scale-95"
            >
              {t('journal.saveBtn')}
            </button>
          </div>
        </form>
      )}

      {/* Mood Trend Summary & AI Analysis Trigger */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Mood Stats Box */}
        <div className="bg-white p-4 rounded-3xl border border-gray-200 shadow-xs flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              {t('journal.moodChartTitle')}
            </h4>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#20301F]">{avgMood}</span>
              <span className="text-xs font-bold text-gray-500">/ 5.0 {t('journal.average')}</span>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              {t('journal.recorded')} <strong className="text-[#2E7D32]">{entries.length}</strong> {t('journal.entriesCount')}
            </p>
          </div>

          {/* Micro Trend Bar */}
          <div className="mt-4 flex items-end gap-1 h-10 border-b border-gray-200 pb-1">
            {entries.slice(0, 10).reverse().map((entry, i) => {
              const heightPercent = (entry.moodScore / 5) * 100;
              return (
                <div
                  key={i}
                  className="flex-1 bg-[#4CAF50] rounded-t-xs hover:bg-[#2E7D32] transition-all relative group"
                  style={{ height: `${heightPercent}%` }}
                  title={`${new Date(entry.createdAt).toLocaleDateString()}: ${entry.moodScore}/5`}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-[#20301F] text-white text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap z-10 transition-opacity">
                    {entry.moodScore}/5
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Progression Analysis Action Card */}
        <div className="md:col-span-2 bg-[#F1F8E9] p-5 rounded-3xl border-2 border-[#A5D6A7] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-[#2E7D32]" />
              <h3 className="font-heading font-extrabold text-base text-[#20301F]">
                {t('journal.aiAnalysisTitle')}
              </h3>
            </div>
            <p className="text-xs text-[#33691E] leading-relaxed">
              {t('journal.aiDesc')}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              onClick={handleRunAiAnalysis}
              disabled={analyzing || entries.length === 0}
              className="bg-[#2E7D32] hover:bg-[#246328] disabled:bg-gray-400 text-white font-extrabold px-4 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-transform active:scale-95"
            >
              {analyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{t('journal.analyzing')}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 fill-current" />
                  <span>{t('journal.analyzeBtn')}</span>
                </>
              )}
            </button>

            {entries.length === 0 && (
              <span className="text-[11px] text-gray-500 font-medium italic">
                {t('journal.minEntries')}
              </span>
            )}
          </div>
        </div>
      </div>

      {analysisError && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-2xl text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{analysisError}</span>
        </div>
      )}

      {/* AI Analysis Result Card */}
      {aiAnalysis && (
        <div className="bg-white p-5 sm:p-6 rounded-3xl border-2 border-[#81C784] shadow-md space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b pb-3 border-gray-100">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-[#2E7D32]" />
              <h3 className="font-heading font-extrabold text-lg text-[#20301F]">
                {t('journal.aiAnalysisTitle')}
              </h3>
            </div>
            <span className="text-xs font-extrabold text-[#2E7D32] bg-[#E3F5DE] px-2.5 py-1 rounded-full border border-[#81C784]">
              {t('journal.updatedJustNow')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            {/* Trend */}
            <div className="bg-[#F9FBF8] p-3.5 rounded-2xl border border-gray-200 space-y-1">
              <h4 className="font-extrabold text-[#20301F] flex items-center gap-1.5 text-xs">
                <TrendingUp className="w-4 h-4 text-[#2E7D32]" />
                <span>{t('journal.trendLabel')}</span>
              </h4>
              <p className="text-gray-700 leading-relaxed">{aiAnalysis.overallTrend}</p>
            </div>

            {/* Symptom Summary */}
            <div className="bg-[#F9FBF8] p-3.5 rounded-2xl border border-gray-200 space-y-1">
              <h4 className="font-extrabold text-[#20301F] flex items-center gap-1.5 text-xs">
                <AlertCircle className="w-4 h-4 text-[#D84315]" />
                <span>{t('journal.symptomLabel')}</span>
              </h4>
              <p className="text-gray-700 leading-relaxed">{aiAnalysis.symptomSummary}</p>
            </div>
          </div>

          {/* Encouragement */}
          <div className="bg-[#E8F5E9] p-4 rounded-2xl border border-[#A5D6A7] space-y-1">
            <h4 className="font-extrabold text-[#1B5E20] flex items-center gap-1.5 text-xs">
              <Heart className="w-4 h-4 text-[#C62828] fill-current" />
              <span>{t('journal.encouragementLabel')}</span>
            </h4>
            <p className="text-[#2E7D32] leading-relaxed font-medium">{aiAnalysis.encouragement}</p>
          </div>

          {/* Recommendations */}
          {aiAnalysis.recommendations && aiAnalysis.recommendations.length > 0 && (
            <div className="bg-[#FFF8E1] p-4 rounded-2xl border border-[#FFE082] space-y-2">
              <h4 className="font-extrabold text-[#5D4037] flex items-center gap-1.5 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#F57F17]" />
                <span>{t('journal.recommendationsLabel')}</span>
              </h4>
              <ul className="space-y-1.5">
                {aiAnalysis.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#4E342E]">
                    <span className="font-black text-[#F57F17]">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Journal Entry Timeline List */}
      <div className="space-y-3">
        <h3 className="font-heading font-extrabold text-lg text-[#20301F] flex items-center gap-2">
          <span>{t('journal.historyTitle')}</span>
        </h3>

        {entries.length === 0 ? (
          <div className="bg-white p-8 rounded-3xl border border-gray-200 text-center space-y-3">
            <div className="text-4xl">📓</div>
            <p className="text-xs sm:text-sm text-gray-600 max-w-sm mx-auto">
              {t('journal.noEntries')}
            </p>
            <button
              onClick={handleOpenForm}
              className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t('journal.newEntry')}</span>
            </button>
          </div>
        ) : (
          entries.map((entry) => {
            const moodInfo = getMoodEmoji(entry.moodScore);
            return (
              <div
                key={entry.id}
                className="bg-white p-4 sm:p-5 rounded-3xl border border-gray-200 shadow-xs hover:border-[#2E7D32] transition-all space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold border ${moodInfo.bg}`}>
                      {moodInfo.emoji} {moodInfo.label}
                    </span>
                    <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(entry.createdAt).toLocaleString(language === 'vi' ? 'vi-VN' : 'en-US', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </span>
                  </div>

                  {deleteConfirmId === entry.id ? (
                    <div className="flex items-center gap-1.5 animate-in fade-in duration-150">
                      <button
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg transition-all shadow-xs"
                      >
                        {language === 'vi' ? 'Xác nhận xóa' : 'Confirm'}
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-[11px] font-bold px-2 py-1 rounded-lg transition-all"
                      >
                        {language === 'vi' ? 'Hủy' : 'Cancel'}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(entry.id)}
                      className="text-gray-400 hover:text-red-600 p-1.5 rounded-lg transition-colors hover:bg-red-50"
                      title={t('journal.deleteBtn')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <h4 className="font-heading font-extrabold text-base text-[#20301F]">
                  {entry.title}
                </h4>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                  {entry.content}
                </p>

                {entry.symptoms && entry.symptoms.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {entry.symptoms.map((s, idx) => (
                      <span
                        key={idx}
                        className="bg-[#F1F8E9] text-[#2E7D32] border border-[#C8E6C9] px-2 py-0.5 rounded-md text-[11px] font-semibold"
                      >
                        🏷️ {s}
                      </span>
                    ))}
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
