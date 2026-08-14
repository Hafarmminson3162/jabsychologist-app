export type ViewType = 
  | 'home' 
  | 'triage' 
  | 'quiz' 
  | 'report' 
  | 'database' 
  | 'scales-list' 
  | 'scale-test'
  | 'journal';

export interface JournalEntry {
  id: string;
  createdAt: string; // ISO date string
  title: string;
  content: string;
  moodScore: number; // 1 (Very Bad) to 5 (Very Good)
  symptoms: string[]; // e.g. ['Mất ngủ', 'Lo âu', 'Mệt mỏi']
  aiFeedback?: string;
}

export interface AiJournalAnalysis {
  overallTrend: string;
  symptomSummary: string;
  encouragement: string;
  recommendations: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export type GenderType = 'female' | 'male' | 'other' | 'prefer_not_to_say';
export type WorkStressType = 'normal' | 'high' | 'severe_burnout';
export type MedicationType = 'psychiatric' | 'somatic' | 'none';
export type SafetyGateStatus = 'ready' | 'not_ready';

export type DomainType = 
  | 'mood' 
  | 'anxiety' 
  | 'cognition' 
  | 'perception' 
  | 'behavior' 
  | 'body' 
  | 'trauma' 
  | 'sleep' 
  | 'substance';

export interface UserProfile {
  name: string;
  age: number;
  gender: GenderType;
  workStress: WorkStressType;
  medication: MedicationType;
  safetyGate: SafetyGateStatus;
  domains: DomainType[];
}

export type OriginType = 
  | 'congenital_neurodevelopmental' 
  | 'acquired_stress_trauma' 
  | 'normal_stress';

export interface Disorder {
  id: string;
  name: string;
  code: string;
  category: string;
  chapterId?: number;
  chapterName?: string;
  prior: number;
  originType: OriginType;
  clinicalDescription: string;
  differentiationFromNormalStress: string;
  dsm5CriteriaSummary: string[];
}

export interface Question {
  id: string;
  code: string;
  category: DomainType;
  chapterId?: number;
  chapterName?: string;
  disorderId?: string;
  disorderName?: string;
  criterion?: string;
  dimension?: string;
  text: string;
  probabilities: Record<string, number>;
}

export interface AnswerHistoryItem {
  question: Question;
  weight: number; // 1.0 | 0.75 | 0.5 | 0.25 | 0.0
}

export interface ClinicalScaleOption {
  label: string;
  score: number;
}

export interface ClinicalScaleQuestion {
  id: string;
  text: string;
  options: ClinicalScaleOption[];
}

export interface ClinicalScale {
  id: 'PHQ-9' | 'GAD-7' | 'PCL-5' | 'PSS-10';
  name: string;
  shortName: string;
  tag: string;
  description: string;
  questionCount: number;
  estMinutes: number;
  thresholdScore: number;
  maxScore: number;
  questions: ClinicalScaleQuestion[];
  getSeverityLabel: (score: number) => {
    level: string;
    color: string;
    badgeClass: string;
    advice: string;
  };
}
