
export enum StressLevel {
  Low = 'Faible',
  Moderate = 'Modéré',
  High = 'Élevé',
  Extreme = 'Critique'
}

export enum Context {
  Work = 'Travail',
  Home = 'Maison',
  Transport = 'Transports',
  School = 'École',
  Social = 'Situations Sociales'
}

export interface AssessmentData {
  stressLevel: StressLevel;
  context: Context;
  mainSymptoms: string[];
}

export interface Recommendation {
  title: string;
  description: string;
  duration: string;
  type: 'breathing' | 'exercise' | 'meditation' | 'advice';
}

export interface Question {
  id: number;
  text: string;
  options: { text: string; value: number }[];
}
