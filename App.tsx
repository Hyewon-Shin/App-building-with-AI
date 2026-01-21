
import React, { useState } from 'react';
import CoupleForm from './components/CoupleForm';
import ResultDisplay from './components/ResultDisplay';
import { ArtStyle, CoupleData, GenerationResult } from './types';
import { generateCoupleImage } from './services/geminiService';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (data: CoupleData) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await generateCoupleImage(data);
      if (response) {
        setResult(response);
      } else {
        setError("MISSION FAILED. UNABLE TO GENERATE IMAGE. RETRY PROTOCOL.");
      }
    } catch (err) {
      console.error(err);
      setError("SYSTEM ERROR. CONNECTION INTERRUPTED.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 text-white">
      {/* Marvel-style Header */}
      <header className="text-center mb-10 relative">
        <div className="inline-block bg-[#E62429] px-4 py-1 mb-2 transform -skew-x-12">
            <span className="block transform skew-x-12 font-bold tracking-wider text-xs uppercase">Powered by Gemini Tech</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-hero tracking-tighter text-white drop-shadow-[0_2px_4px_rgba(230,36,41,0.5)]">
          SOULMATE <span className="text-[#E62429]">VISUALIZER</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-lg mx-auto mt-2 font-light tracking-wide border-t border-slate-700 pt-4">
          INITIATE COUPLE RENDERING SEQUENCE
        </p>
      </header>

      <main className="w-full max-w-4xl space-y-8 relative z-10">
        <div className="tech-panel clip-angled p-1 md:p-8 relative overflow-hidden group">
          {/* Decorative tech lines */}
          <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-[#E62429] opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-[#E62429] opacity-50"></div>
          
          <div className="relative z-10 p-4">
            <CoupleForm onSubmit={handleGenerate} isLoading={loading} />
          </div>
        </div>

        {error && (
          <div className="bg-red-900/50 border-l-4 border-[#E62429] p-4 text-red-200 font-mono tracking-wide animate-pulse">
            <span className="font-bold mr-2">[ERROR]</span> {error}
          </div>
        )}

        <ResultDisplay result={result} isLoading={loading} />
      </main>

      <footer className="mt-auto pt-16 pb-8 text-slate-500 text-xs font-mono uppercase tracking-widest text-center">
        Stark Industries Design Protocol • Gemini 2.5 Flash Engine
      </footer>
    </div>
  );
};

export default App;
