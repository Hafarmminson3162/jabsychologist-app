import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { TriageView } from './components/TriageView';
import { QuizView } from './components/QuizView';
import { ReportView } from './components/ReportView';
import { DatabaseView } from './components/DatabaseView';
import { ScalesListView } from './components/ScalesListView';
import { ScaleTestView } from './components/ScaleTestView';
import { JournalView } from './components/JournalView';
import { AiChatWidget } from './components/AiChatWidget';
import { CrisisModal } from './components/CrisisModal';
import { IntroModal } from './components/IntroModal';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Question, UserProfile, ViewType } from './types';
import { BayesianEngine } from './utils/bayesEngine';
import { DSM5_QUESTIONS } from './data/questions';

function MainApp() {
  const { language, isIntroOpen, setIsIntroOpen } = useLanguage();
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState<boolean>(false);
  const [isSafetyGateRedirect, setIsSafetyGateRedirect] = useState<boolean>(false);

  // User Triage Profile
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Bạn',
    age: 25,
    gender: 'female',
    workStress: 'normal',
    medication: 'none',
    safetyGate: 'ready',
    domains: ['mood', 'anxiety', 'sleep']
  });

  // Bayesian Triage State
  const [priors, setPriors] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [answeredQuestionIds, setAnsweredQuestionIds] = useState<string[]>([]);
  const [questionHistory, setQuestionHistory] = useState<
    Array<{
      question: Question;
      priorsBefore: Record<string, number>;
      weight: number;
    }>
  >([]);
  const [stepCount, setStepCount] = useState<number>(1);

  // Selected Clinical Scale ID
  const [selectedScaleId, setSelectedScaleId] = useState<'PHQ-9' | 'GAD-7' | 'PCL-5' | 'PSS-10'>('PHQ-9');

  // Start Bayesian Quiz after Triage
  const handleStartQuiz = (newProfile: UserProfile) => {
    setProfile(newProfile);

    // 1. Calculate informed initial priors
    const initialPriors = BayesianEngine.initializePriors(newProfile);
    setPriors(initialPriors);

    // 2. Select first question matching user's domains
    const firstQ = BayesianEngine.getNextBestQuestion(new Set(), initialPriors, newProfile);
    setCurrentQuestion(firstQ);
    setAnsweredQuestionIds(firstQ ? [firstQ.id] : []);
    setQuestionHistory([]);
    setStepCount(1);
    setCurrentView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle user's answer to current question
  const handleAnswerQuestion = (weight: number) => {
    if (!currentQuestion) return;

    // 1. Update Priors using Bayes rule
    const nextPriors = BayesianEngine.calculatePosterior(priors, currentQuestion.id, weight);

    // 2. Save step to history for back navigation
    setQuestionHistory(prev => [
      ...prev,
      {
        question: currentQuestion,
        priorsBefore: priors,
        weight
      }
    ]);

    setPriors(nextPriors);

    // 3. Check early stopping condition
    const confidence = BayesianEngine.getConfidencePercent(nextPriors);
    const totalAnswered = answeredQuestionIds.length;

    if (confidence >= 82 || totalAnswered >= 14 || totalAnswered >= DSM5_QUESTIONS.length) {
      // Sufficient clinical confidence reached -> show report
      setCurrentView('report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 4. Select next question
    const nextQ = BayesianEngine.getNextBestQuestion(
      new Set(answeredQuestionIds),
      nextPriors,
      profile
    );

    if (!nextQ) {
      // No more questions -> show report
      setCurrentView('report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentQuestion(nextQ);
    setAnsweredQuestionIds(prev => [...prev, nextQ.id]);
    setStepCount(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pop previous question
  const handlePopPrevious = () => {
    if (questionHistory.length === 0) return;

    const lastItem = questionHistory[questionHistory.length - 1];
    setPriors(lastItem.priorsBefore);
    setCurrentQuestion(lastItem.question);
    setAnsweredQuestionIds(prev => prev.slice(0, -1));
    setQuestionHistory(prev => prev.slice(0, -1));
    setStepCount(prev => Math.max(1, prev - 1));
  };

  // Finish early and view report
  const handleFinishEarly = () => {
    setCurrentView('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Switch view handler
  const handleSwitchView = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCrisisModal = (isRedirect = false) => {
    setIsSafetyGateRedirect(isRedirect);
    setIsCrisisModalOpen(true);
  };

  const handleSelectScale = (scaleId: 'PHQ-9' | 'GAD-7' | 'PCL-5' | 'PSS-10') => {
    setSelectedScaleId(scaleId);
    setCurrentView('scale-test');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFDF9] text-[#20301F]">
      {/* Sticky Top Navbar */}
      <Navbar
        currentView={currentView}
        onSwitchView={handleSwitchView}
        onOpenCrisisModal={() => handleOpenCrisisModal(false)}
        onOpenIntroModal={() => setIsIntroOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        {currentView === 'home' && (
          <HomeView onSwitchView={handleSwitchView} />
        )}

        {currentView === 'triage' && (
          <TriageView
            onStartQuiz={handleStartQuiz}
            onCancel={() => handleSwitchView('home')}
            onOpenCrisisModal={() => handleOpenCrisisModal(true)}
          />
        )}

        {currentView === 'quiz' && (
          <QuizView
            currentQuestion={currentQuestion}
            stepCount={stepCount}
            totalEstSteps={12}
            confidencePercent={BayesianEngine.getConfidencePercent(priors)}
            onAnswer={handleAnswerQuestion}
            onPopPrevious={handlePopPrevious}
            canPopPrevious={questionHistory.length > 0}
            onFinishEarly={handleFinishEarly}
          />
        )}

        {currentView === 'report' && (
          <ReportView
            priors={priors}
            profile={profile}
            onSwitchView={handleSwitchView}
            onResetQuiz={() => handleSwitchView('triage')}
          />
        )}

        {currentView === 'database' && (
          <DatabaseView onSwitchView={handleSwitchView} />
        )}

        {currentView === 'scales-list' && (
          <ScalesListView
            profile={profile}
            onSelectScale={handleSelectScale}
            onSwitchView={handleSwitchView}
          />
        )}

        {currentView === 'scale-test' && (
          <ScaleTestView
            scaleId={selectedScaleId}
            onBackToScales={() => handleSwitchView('scales-list')}
            onSwitchView={handleSwitchView}
          />
        )}

        {currentView === 'journal' && (
          <JournalView />
        )}
      </main>

      {/* Floating AI Chat Widget */}
      <AiChatWidget />

      {/* Footer */}
      <footer className="bg-white border-t-2 border-[#CBEAC2] mt-12 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#4F6350]">
          <div className="flex items-center gap-2">
            <span className="font-heading font-extrabold text-sm text-[#2E7D32]">
              Jabsychologist 🐸
            </span>
            <span>— {language === 'vi' ? 'Sàng lọc Sức khỏe Tinh thần chuẩn DSM-5' : 'DSM-5 Mental Health Screening'}</span>
          </div>
          <div className="text-center md:text-right">
            <div>
              * {language === 'vi' ? 'Kết quả tham khảo định hướng — không thay thế cho chẩn đoán của chuyên gia y tế hay bác sĩ tâm thần.' : 'Educational reference tool — does not replace professional medical diagnosis or psychiatric consultation.'}
            </div>
            <div className="mt-1 text-[#8A9A85] flex flex-col gap-0.5">
              <div>{language === 'vi' ? 'Dữ liệu hoàn toàn bảo mật trong trình duyệt' : '100% Confidential local session'}</div>
              <div>{language === 'vi' ? 'Thiết kế bởi Sơn Hà' : 'Designed by Son Ha'}</div>
            </div>
          </div>
        </div>
      </footer>

      {/* Intro Modal Popup */}
      <IntroModal
        isOpen={isIntroOpen}
        onClose={() => setIsIntroOpen(false)}
      />

      {/* Crisis & Safety Gate Modal */}
      <CrisisModal
        isOpen={isCrisisModalOpen}
        onClose={() => setIsCrisisModalOpen(false)}
        isSafetyGateRedirect={isSafetyGateRedirect}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}

