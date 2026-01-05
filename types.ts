
export enum Recommendation {
  BUILD = 'BUILD',
  DEFER = 'DEFER',
  IGNORE = 'IGNORE',
}

export enum Confidence {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export type TimePressure = 'Low' | 'Medium' | 'High';
export type OutcomeRating = 'helpful' | 'neutral' | 'hurt';

export interface ProblemAnalysis {
  sourceText: string;
  problem: string;
  priority: number;
  confidence: Confidence;
  recommendation: Recommendation;
  reasoning: string;
}

export interface DecisionContext {
  timePressure: TimePressure;
  emotionalState: string;
  constraints: string;
}

export interface Decision {
  id: string;
  date: string;
  analysis: ProblemAnalysis;
  context: DecisionContext;
  outcome: string | null;
  outcomeRating: OutcomeRating | null;
}

export type Page = 'home' | 'features' | 'pricing' | 'login' | 'signup' | 'app';

// For the main app navigation
export type AppView = 'newDecision' | 'decisionMemory' | 'decisionTwin' | 'dashboard';

// For the structured Decision Twin insights
export type ImpactLevel = 'High' | 'Medium' | 'Low';
export type BiasStrength = 'Weak' | 'Moderate' | 'Strong';
export type Trend = 'increasing' | 'decreasing' | 'stable';
export type AuditIconType = 'anxiety' | 'priority' | 'perfectionism' | 'fatigue' | 'default';

export interface LogicAuditItem {
  icon: AuditIconType;
  title: string;
  description: string;
  impact: ImpactLevel;
  biasStrength: BiasStrength;
  trend: Trend;
}

export interface AllocationMix {
  build: number;
  defer: number;
  ignore: number;
}

export interface DecisionTwinInsightsData {
  logicAudit: LogicAuditItem[];
  decisionTip: string;
  twinDisagreement: string | null;
  consistentlyAvoidedPaths: string[];
}
