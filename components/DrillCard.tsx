
import React from 'react';
import { Drill } from '../types';

interface DrillCardProps {
  drill: Drill;
  category: 'Calentamiento' | 'Parte Principal' | 'Vuelta a la Calma';
}

export const DrillCard: React.FC<DrillCardProps> = ({ drill, category }) => {
  const intensityColors = {
    'Baja': 'text-blue-400 border-blue-400',
    'Media': 'text-yellow-400 border-yellow-400',
    'Alta': 'text-red-400 border-red-400'
  };

  return (
    <div className="glass-panel p-6 rounded-2xl mb-4 transition-all hover:border-emerald-500/50 group">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
            {category}
          </span>
          <h3 className="text-xl font-bold mt-2 text-white group-hover:text-emerald-300 transition-colors">
            {drill.name}
          </h3>
        </div>
        <div className="flex gap-2">
          <span className="text-sm bg-slate-800 px-3 py-1 rounded-full text-slate-300 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {drill.duration}
          </span>
          <span className={`text-sm border px-3 py-1 rounded-full ${intensityColors[drill.intensity] || 'text-slate-300 border-slate-700'}`}>
            Intensidad: {drill.intensity}
          </span>
        </div>
      </div>
      
      <p className="text-slate-300 mb-4 leading-relaxed">
        {drill.description}
      </p>

      <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
        <h4 className="text-sm font-semibold text-emerald-400 mb-2 uppercase tracking-wide">Puntos Clave del Entrenador:</h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {drill.coachingPoints.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-400">
              <span className="text-emerald-500 font-bold">•</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
