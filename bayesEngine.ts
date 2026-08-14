import { Disorder, Question, UserProfile } from '../types';
import { DSM5_DISORDERS } from '../data/disorders';
import { DSM5_QUESTIONS } from '../data/questions';

export class BayesianEngine {
  static initializePriors(profile: UserProfile): Record<string, number> {
    const priors: Record<string, number> = {};
    let total = 0;

    DSM5_DISORDERS.forEach(d => {
      let weight = d.prior;

      // Age group adjustments
      if (profile.age < 18) {
        if (d.id === 'adhd') weight *= 2.0;
        if (d.id === 'bipolar' || d.id === 'schizophrenia_spectrum') weight *= 0.5;
      } else if (profile.age >= 18 && profile.age <= 35) {
        if (d.id === 'mdd' || d.id === 'gad' || d.id === 'social_anxiety') weight *= 1.3;
      } else if (profile.age > 50) {
        if (d.id === 'insomnia_disorder' || d.id === 'gad') weight *= 1.5;
        if (d.id === 'adhd') weight *= 0.4;
      }

      // Work stress adjustments (burnout vs clinical vs normal)
      if (profile.workStress === 'severe_burnout') {
        if (d.id === 'normal_occupational_stress') weight *= 3.0;
        if (d.id === 'adjustment_disorder') weight *= 2.2;
        if (d.id === 'gad') weight *= 1.4;
        if (d.id === 'healthy_normal') weight *= 0.2;
      } else if (profile.workStress === 'normal') {
        if (d.id === 'healthy_normal') weight *= 2.5;
        if (d.id === 'normal_occupational_stress') weight *= 0.5;
      }

      priors[d.id] = weight;
      total += weight;
    });

    // Normalize so sum of priors = 1
    Object.keys(priors).forEach(id => {
      priors[id] /= total;
    });

    return priors;
  }

  static calculatePosterior(
    currentPriors: Record<string, number>,
    questionId: string,
    answerWeight: number // 1.0, 0.75, 0.5, 0.25, 0.0
  ): Record<string, number> {
    const question = DSM5_QUESTIONS.find(q => q.id === questionId);
    if (!question || answerWeight === 0.5) {
      return { ...currentPriors };
    }

    const nextProbs: Record<string, number> = {};
    let marginal = 0;

    DSM5_DISORDERS.forEach(d => {
      const prior = currentPriors[d.id] || 0.01;
      let sensitivity = question.probabilities[d.id];
      if (sensitivity === undefined) {
        sensitivity = d.id === 'healthy_normal' ? 0.05 : 0.15;
      }
      
      // Bayes' rule: P(D|E) = P(D) * P(E|D) / P(E)
      const likelihood = answerWeight * sensitivity + (1 - answerWeight) * (1 - sensitivity);
      const unnormalized = prior * likelihood;
      nextProbs[d.id] = unnormalized;
      marginal += unnormalized;
    });

    // Normalize
    if (marginal > 0) {
      Object.keys(nextProbs).forEach(id => {
        nextProbs[id] /= marginal;
      });
    }

    return nextProbs;
  }

  static calculateEntropy(probs: Record<string, number>): number {
    let entropy = 0;
    Object.values(probs).forEach(p => {
      if (p > 0.0001) {
        entropy -= p * Math.log2(p);
      }
    });
    return entropy;
  }

  static getNextBestQuestion(
    answeredIds: Set<string>,
    priors: Record<string, number>,
    profile: UserProfile
  ): Question | null {
    const remaining = DSM5_QUESTIONS.filter(q => !answeredIds.has(q.id));
    if (remaining.length === 0) return null;

    // First filter by user's selected domains if in first 5 questions
    if (answeredIds.size < 5 && profile.domains && profile.domains.length > 0) {
      const domainRemaining = remaining.filter(q => profile.domains.includes(q.category));
      if (domainRemaining.length > 0) {
        return domainRemaining[Math.floor(Math.random() * domainRemaining.length)];
      }
    }

    // Entropy reduction selection: pick question that tests the top probability disorders
    const sortedDisorders = Object.entries(priors)
      .sort((a, b) => b[1] - a[1])
      .map(entry => entry[0]);

    const topDisorderId = sortedDisorders[0];
    const secondDisorderId = sortedDisorders[1];

    // Find questions that help differentiate top 2 disorders
    const differentiating = remaining.filter(q => {
      const probTop = q.probabilities[topDisorderId] || 0.15;
      const probSecond = q.probabilities[secondDisorderId] || 0.15;
      return Math.abs(probTop - probSecond) > 0.25;
    });

    if (differentiating.length > 0) {
      return differentiating[Math.floor(Math.random() * differentiating.length)];
    }

    // Fallback to any remaining question
    return remaining[Math.floor(Math.random() * remaining.length)];
  }

  static getConfidencePercent(priors: Record<string, number>): number {
    const entropy = this.calculateEntropy(priors);
    // Max entropy for 13 classes is log2(13) ≈ 3.7
    // When entropy approaches 0, confidence approaches 96%
    const maxEntropy = Math.log2(DSM5_DISORDERS.length);
    const confidence = Math.round((1 - (entropy / maxEntropy)) * 100);
    return Math.min(96, Math.max(30, confidence));
  }
}
