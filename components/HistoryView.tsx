
import React from 'react';
import { TrainingPlan, UserProfile } from '../types';

interface HistoryViewProps {
  history: TrainingPlan[];
  profile: UserProfile;
  onSelectPlan: (plan: TrainingPlan) => void;
  onDeletePlan: (id: string) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history, profile, onSelectPlan, onDeletePlan }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-panel p-6 rounded-2xl border-emerald-500/20">
          <p className="text-slate-400 text-sm uppercase font-bold mb-1">Sesiones Totales</p>
          <p className="text-4xl font-black text-white">{profile.totalSessions}</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border-blue-500/20">
          <p className="text-slate-400 text-sm uppercase font-bold mb-1">Último Entrenamiento</p>
          <p className="text-xl font-bold text-white">{profile.lastTrainingDate ? new Date(profile.lastTrainingDate).toLocaleDateString() : 'N/A'}</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border-purple-500/20">
          <p className="text-slate-400 text-sm uppercase font-bold mb-1">Nivel de Usuario</p>
          <p className="text-xl font-bold text-purple-400">Pro Player</p>
        </div>
      </div>

      {/* History List */}
      <div className="glass-panel rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-white/5">
          <h3 className="text-xl font-bold text-white">Historial de Clases</h3>
        </div>
        
        <div className="divide-y divide-white/10">
          {history.length === 0 ? (
            <div className="p-12 text-center text-slate-500 italic">
              Aún no has generado ningún plan de entrenamiento.
            </div>
          ) : (
            history.map((plan) => (
              <div key={plan.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-white/5 transition-colors">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">
                      {plan.preferences.goal}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(plan.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">{plan.title}</h4>
                  <p className="text-sm text-slate-400 line-clamp-1">{plan.description}</p>
                </div>
                
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <button 
                    onClick={() => onSelectPlan(plan)}
                    className="flex-1 md:flex-none px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg text-sm font-bold transition-all"
                  >
                    Ver Detalles
                  </button>
                  <button 
                    onClick={() => onDeletePlan(plan.id)}
                    className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                    title="Eliminar del historial"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
