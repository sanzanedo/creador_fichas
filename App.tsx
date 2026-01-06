
import React, { useState } from 'react';
import { Sparkles, Printer, FileDown, BookOpen, Layers } from 'lucide-react';
import { Level, TargetAudience, Worksheet, GenerationState, MicrotareaTemplate } from './types';
import { generateELEWorksheet } from './services/geminiService';
import GeneratorForm from './components/GeneratorForm';
import WorksheetDisplay from './components/WorksheetDisplay';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    loading: false,
    error: null,
    worksheet: null
  });

  const handleGenerate = async (topic: string, level: Level, audience: TargetAudience, template: MicrotareaTemplate) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const worksheet = await generateELEWorksheet(topic, level, audience, template);
      setState({
        loading: false,
        error: null,
        worksheet
      });
    } catch (err) {
      console.error(err);
      setState({
        loading: false,
        error: 'Hubo un error al generar la ficha. Por favor, inténtalo de nuevo.',
        worksheet: null
      });
    }
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById('worksheet-to-print');
    if (!element) return;
    
    // Use the global html2pdf instance from the script tag
    const h2p = (window as any).html2pdf;
    if (!h2p) {
      alert("Error: La librería de PDF no se cargó correctamente.");
      return;
    }

    const opt = {
      margin: 0,
      filename: `ELE_${state.worksheet?.title.replace(/\s+/g, '_') || 'Ficha'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        letterRendering: true,
        scrollY: -window.scrollY 
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    h2p().set(opt).from(element).save();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 no-print">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight leading-none">
                ELE<span className="text-indigo-600">Creator</span>
              </h1>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Teacher Edition</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {state.worksheet && (
              <>
                <button
                  onClick={() => window.print()}
                  className="hidden md:flex items-center gap-2 text-slate-600 hover:text-slate-900 px-4 py-2 rounded-lg transition-colors font-medium text-sm"
                >
                  <Printer size={18} />
                  Imprimir
                </button>
                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-all font-semibold text-sm shadow-md shadow-indigo-100"
                >
                  <FileDown size={18} />
                  Exportar PDF
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar / Form */}
          <aside className="lg:col-span-4 no-print">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 p-8 sticky top-28">
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-amber-100 p-1.5 rounded-lg">
                  <Sparkles className="text-amber-600 w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-800 tracking-tight">Crea tu material</h2>
              </div>
              
              <GeneratorForm onGenerate={handleGenerate} isLoading={state.loading} />
              
              {state.error && (
                <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 font-medium">
                  {state.error}
                </div>
              )}
            </div>
          </aside>

          {/* Worksheet Area */}
          <section className="lg:col-span-8">
            {state.loading ? (
              <div className="flex flex-col items-center justify-center min-h-[500px] bg-white rounded-3xl shadow-sm border border-slate-100 text-center p-12">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-indigo-200 blur-2xl rounded-full opacity-50 animate-pulse"></div>
                  <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent shadow-lg"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Conectando con la Gen Z...</h3>
                <p className="text-slate-500 max-w-xs mx-auto">
                  Estamos diseñando una tarea irresistible para tus alumnos. Solo un momento.
                </p>
              </div>
            ) : state.worksheet ? (
              <div id="worksheet-to-print" className="animate-in fade-in slide-in-from-bottom-6 duration-700 origin-top">
                <WorksheetDisplay worksheet={state.worksheet} />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[500px] border-2 border-dashed border-slate-200 rounded-[2.5rem] text-center p-12 bg-slate-50/50">
                <div className="bg-white p-6 rounded-3xl shadow-sm mb-6">
                  <Layers className="text-indigo-400 w-12 h-12" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3 tracking-tight">¿Qué vamos a aprender hoy?</h3>
                <p className="text-slate-500 max-w-sm text-lg leading-relaxed">
                  Elige un tema literario o actual y deja que la IA cree una microtarea épica para tus adolescentes.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-10 no-print">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} ELE Creator. Fichas que los alumnos sí quieren hacer.
          </p>
          <div className="flex gap-6">
             <a href="#" className="text-slate-400 hover:text-indigo-600 text-sm font-semibold transition-colors">Guía de Uso</a>
             <a href="#" className="text-slate-400 hover:text-indigo-600 text-sm font-semibold transition-colors">Sugerencias</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
