
import React, { useState, useEffect } from 'react';
import { Worksheet } from '../types';
import { 
  BookMarked, 
  CheckCircle2, 
  Timer, 
  Lightbulb, 
  Hash, 
  Rocket, 
  Quote, 
  GraduationCap,
  Sparkle,
  Image as ImageIcon
} from 'lucide-react';

interface WorksheetDisplayProps {
  worksheet: Worksheet;
}

const WorksheetDisplay: React.FC<WorksheetDisplayProps> = ({ worksheet }) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax speed modifier
  const parallaxStyle = {
    transform: `translateY(${offset * 0.12}px) rotate(${offset * 0.05}deg)`,
  };

  return (
    <div className="print-area space-y-8">
      {/* Student View Card */}
      <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden print:shadow-none print:border-slate-300">
        
        {/* Thematic Banner Image */}
        {worksheet.imageUrl ? (
          <div className="relative h-64 md:h-80 overflow-hidden">
            <img 
              src={worksheet.imageUrl} 
              alt={worksheet.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-8 right-8 text-white z-10">
               <div className="flex items-center gap-2 mb-2">
                 <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em] border border-white/30">
                   {worksheet.level.split(' ')[0]}
                 </span>
                 <span className="bg-amber-400 text-amber-950 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em]">
                   {worksheet.targetAudience}
                 </span>
               </div>
               <h2 className="text-3xl md:text-4xl font-black leading-tight drop-shadow-lg">
                 {worksheet.title}
               </h2>
            </div>
          </div>
        ) : (
          /* Fallback Header if no image */
          <div className="relative bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-8 md:p-12 text-white">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Rocket size={120} className="-rotate-12" />
            </div>
            
            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em] border border-white/30">
                  Nivel {worksheet.level.split(' ')[0]}
                </span>
                <span className="bg-amber-400 text-amber-950 px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em]">
                  {worksheet.targetAudience}
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tight text-white drop-shadow-sm">
                {worksheet.title}
              </h2>
            </div>
          </div>
        )}

        {/* Content Section */}
        <div className="p-8 md:p-12 space-y-12">
          
          <div className="flex items-center gap-4 border-b border-slate-100 pb-8">
            <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl border border-slate-200">
              <Timer size={18} className="text-indigo-600" />
              <span className="text-sm font-bold text-slate-700">{worksheet.microtarea.estimatedTime}</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl border border-slate-200">
              <ImageIcon size={18} className="text-fuchsia-600" />
              <span className="text-sm font-bold text-slate-700">Ilustración IA Generativa</span>
            </div>
          </div>

          {/* Top Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Essential Toolbox */}
            <div className="space-y-8">
              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-indigo-100 p-2 rounded-xl text-indigo-600">
                    <BookMarked size={20} />
                  </div>
                  <h3 className="font-extrabold uppercase text-xs tracking-widest text-slate-400">Toolbox Gramatical</h3>
                </div>
                <div className="space-y-3">
                  {worksheet.grammarPoints.map((point, i) => (
                    <div key={i} className="flex items-start gap-3 text-slate-700 font-medium p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <CheckCircle2 size={18} className="text-indigo-500 mt-0.5 shrink-0" />
                      <span className="text-sm leading-snug">{point}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-fuchsia-100 p-2 rounded-xl text-fuchsia-600">
                    <Hash size={20} />
                  </div>
                  <h3 className="font-extrabold uppercase text-xs tracking-widest text-slate-400">Vocabulario Top</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {worksheet.vocabulary.map((word, i) => (
                    <span key={i} className="bg-white text-slate-800 px-4 py-2 rounded-2xl text-sm font-bold border-2 border-slate-100 shadow-sm hover:border-fuchsia-200 transition-colors">
                      {word}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Cultural / Context Box with Parallax */}
            <div className="space-y-6">
              {worksheet.culturalNote && (
                <section className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border border-amber-100 relative overflow-hidden group min-h-[220px]">
                  <div 
                    className="absolute -top-4 -right-4 text-amber-100/50 pointer-events-none transition-transform duration-100 ease-out"
                    style={parallaxStyle}
                  >
                    <Sparkle size={120} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4 text-amber-700">
                      <Quote size={24} className="opacity-50" />
                      <h3 className="font-extrabold uppercase text-xs tracking-widest">Sabías que...</h3>
                    </div>
                    <p className="text-amber-900/80 text-lg leading-relaxed font-medium italic">
                      "{worksheet.culturalNote}"
                    </p>
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* Microtarea (The Main Event) */}
          <section className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-fuchsia-600 rounded-[2.5rem] blur opacity-10"></div>
            <div className="relative bg-white rounded-[2rem] p-8 md:p-10 border-2 border-slate-100 shadow-inner overflow-hidden">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-100">
                  <Rocket size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Microtarea: ¡A tope!</h3>
                  <p className="text-indigo-600 font-bold text-xs uppercase tracking-widest">Reto Comunicativo</p>
                </div>
              </div>
              
              <div className="space-y-8">
                <div className="prose prose-slate prose-lg max-w-none">
                  <h4 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-3">Misión:</h4>
                  <p className="text-slate-700 text-xl font-medium leading-relaxed">
                    {worksheet.microtarea.instruction}
                  </p>
                </div>
                
                <div className="bg-slate-50 p-8 rounded-3xl border-2 border-dashed border-slate-200 relative">
                  <div className="absolute top-4 right-4 text-slate-200">
                    <Lightbulb size={40} />
                  </div>
                  <p className="text-2xl md:text-3xl leading-relaxed text-indigo-900 handwritten font-medium">
                    {worksheet.microtarea.activity}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Teacher's Master Section */}
      <div className="bg-slate-900 text-white rounded-[2rem] p-10 no-print border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 text-white/5 pointer-events-none">
          <GraduationCap size={150} />
        </div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white/10 p-2 rounded-xl text-white">
              <Lightbulb size={24} />
            </div>
            <h3 className="text-xl font-black tracking-tight">Guía de Supervivencia Docente</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
             <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <p className="text-slate-300 leading-relaxed whitespace-pre-line text-lg">
                  {worksheet.teacherNotes}
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorksheetDisplay;
