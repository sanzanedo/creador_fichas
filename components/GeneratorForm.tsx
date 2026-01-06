
import React, { useState } from 'react';
import { Level, TargetAudience, MicrotareaTemplate } from '../types';
import { Sparkles, Zap, Layout } from 'lucide-react';

interface GeneratorFormProps {
  onGenerate: (topic: string, level: Level, audience: TargetAudience, template: MicrotareaTemplate) => void;
  isLoading: boolean;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState<Level>(Level.B1);
  const [template, setTemplate] = useState<MicrotareaTemplate>(MicrotareaTemplate.TikTok);
  const audience = TargetAudience.Teens;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerate(topic, level, audience, template);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wider">
          Tema / Concepto
        </label>
        <div className="relative">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Ej: El Quijote en Instagram"
            className="w-full pl-4 pr-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-800"
            required
          />
        </div>
        <p className="text-[10px] text-slate-400 italic px-1">Tip: Los temas literarios funcionan genial con el presente.</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wider">
          Formato de Microtarea
        </label>
        <div className="relative">
          <select
            value={template}
            onChange={(e) => setTemplate(e.target.value as MicrotareaTemplate)}
            className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all font-medium text-slate-800 appearance-none"
          >
            {Object.values(MicrotareaTemplate).map((tmpl) => (
              <option key={tmpl} value={tmpl}>{tmpl}</option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            <Layout size={18} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wider">
            Nivel
          </label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as Level)}
            className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all font-medium text-slate-800"
          >
            {Object.values(Level).map((lvl) => (
              <option key={lvl} value={lvl}>{lvl.split(' ')[0]}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-600 ml-1 uppercase tracking-wider">
            Perfil
          </label>
          <div className="w-full px-4 py-3.5 bg-indigo-50 border-2 border-indigo-100 rounded-2xl font-bold text-indigo-700 flex items-center gap-2 text-xs truncate">
            <Zap size={14} className="shrink-0" />
            Adolescentes
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading || !topic.trim()}
        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold py-4 px-6 rounded-2xl hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-200 group"
      >
        {isLoading ? (
          <>
            <div className="animate-spin h-5 w-5 border-3 border-white border-t-transparent rounded-full"></div>
            Diseñando...
          </>
        ) : (
          <>
            <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
            ¡Generar Magia ELE!
          </>
        )}
      </button>
    </form>
  );
};

export default GeneratorForm;
