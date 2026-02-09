
import React from 'react';
import { POSITIONS, AGES, GOALS, FOCUSES } from '../constants';
import { UserPreferences, Position, AgeRange, Goal, Focus } from '../types';

interface TrainingFormProps {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onGenerate: () => void;
  isLoading: boolean;
}

export const TrainingForm: React.FC<TrainingFormProps> = ({ 
  preferences, 
  setPreferences, 
  onGenerate,
  isLoading
}) => {
  const handleChange = (field: keyof UserPreferences, value: string) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="glass-panel p-8 rounded-3xl shadow-2xl space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Position */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Tu Posición</label>
          <div className="grid grid-cols-2 gap-2">
            {POSITIONS.map((pos) => (
              <button
                key={pos}
                onClick={() => handleChange('position', pos)}
                className={`px-4 py-3 rounded-xl border transition-all text-sm font-semibold ${
                  preferences.position === pos 
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                    : 'border-slate-700 hover:border-slate-500 text-slate-400'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        {/* Age Range */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Categoría / Edad</label>
          <select
            value={preferences.age}
            onChange={(e) => handleChange('age', e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            {AGES.map(age => <option key={age} value={age}>{age}</option>)}
          </select>
        </div>

        {/* Goal */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Objetivo Principal</label>
          <select
            value={preferences.goal}
            onChange={(e) => handleChange('goal', e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            {GOALS.map(goal => <option key={goal} value={goal}>{goal}</option>)}
          </select>
        </div>

        {/* Focus */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-400">Enfoque de Sesión</label>
          <select
            value={preferences.focus}
            onChange={(e) => handleChange('focus', e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            {FOCUSES.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="w-full soccer-gradient py-4 rounded-xl text-lg font-bold shadow-lg hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Diseñando entrenamiento...
          </>
        ) : (
          'Generar Mi Plan Pro'
        )}
      </button>
    </div>
  );
};
