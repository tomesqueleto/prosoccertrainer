
export type Position = 'Portero' | 'Defensa' | 'Mediocentro' | 'Delantero';
export type AgeRange = 'Infantil (U8-U12)' | 'Juvenil (U13-U17)' | 'Adulto (18+)' | 'Veterano (35+)';
export type Goal = 'Velocidad' | 'Resistencia' | 'Control de Balón' | 'Finalización' | 'Fuerza Explosiva' | 'Agilidad';
export type Focus = 'Recuperación' | 'Pre-partido' | 'Alta Intensidad' | 'Técnico-Táctico';

export interface Drill {
  name: string;
  duration: string;
  intensity: 'Baja' | 'Media' | 'Alta';
  description: string;
  coachingPoints: string[];
}

export interface TrainingPlan {
  id: string;
  date: string;
  title: string;
  description: string;
  warmup: Drill[];
  mainSet: Drill[];
  coolDown: Drill[];
  estimatedTotalTime: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  position: Position;
  age: AgeRange;
  goal: Goal;
  focus: Focus;
}

export interface UserProfile {
  name: string;
  totalSessions: number;
  lastTrainingDate: string | null;
}
