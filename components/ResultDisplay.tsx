
import React from 'react';
import { GenerationResult } from '../types';

interface Props {
  result: GenerationResult | null;
  isLoading: boolean;
}

const ResultDisplay: React.FC<Props> = ({ result, isLoading }) => {
  if (!result && !isLoading) return null;

  return (
    <div className="tech-panel p-1 animate-fade-in mt-8 border-t-4 border-[#E62429]">
      <div className="bg-slate-900/80 p-6 md:p-8">
        <div className="flex justify-between items-end mb-4 border-b border-slate-700 pb-2">
            <h3 className="text-2xl font-hero text-white tracking-wide">
                GENERATION OUTPUT
            </h3>
            <span className="text-xs font-mono text-[#E62429] animate-pulse">
                {isLoading ? "● STATUS: RENDERING" : "● STATUS: COMPLETE"}
            </span>
        </div>
      
        <div className="relative aspect-square w-full max-w-md mx-auto overflow-hidden bg-slate-950 border border-slate-700 shadow-inner group">
            {/* Tech Corners */}
            <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-white/30"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-white/30"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-white/30"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-white/30"></div>

            {isLoading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                <div className="relative w-24 h-24">
                    <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-[#E62429] rounded-full border-t-transparent animate-spin"></div>
                    <div className="absolute inset-4 border-4 border-slate-800 rounded-full"></div>
                    <div className="absolute inset-4 border-4 border-white rounded-full border-b-transparent animate-spin-reverse opacity-50"></div>
                </div>
                <p className="text-[#E62429] font-mono text-sm tracking-widest blink">CONSTRUCTING VISUALS...</p>
            </div>
            ) : result ? (
            <img
                src={result.imageUrl}
                alt="Generated Couple"
                className="w-full h-full object-cover relative z-0 transition-all duration-700 hover:scale-105"
                onLoad={(e) => (e.currentTarget.style.opacity = '1')}
                style={{ opacity: 0 }}
            />
            ) : null}
            
            {/* Grid overlay for tech feel */}
            {!isLoading && <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>}
        </div>

        {result && !isLoading && (
            <div className="mt-8 flex flex-wrap justify-center gap-6">
            <button
                onClick={() => {
                const link = document.createElement('a');
                link.href = result.imageUrl;
                link.download = 'marvel-couple-variant.png';
                link.click();
                }}
                className="group relative px-8 py-3 bg-white text-black font-hero font-bold tracking-wider hover:bg-slate-200 transition-colors clip-angled"
            >
                DOWNLOAD ASSET
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#E62429] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </button>
            <button
                onClick={() => {
                if (navigator.share) {
                    navigator.share({
                    title: 'Soulmate Visualizer',
                    text: 'Mission Accomplished. View the result.',
                    url: window.location.href
                    }).catch(console.error);
                } else {
                    alert("Sharing not authorized on this terminal.");
                }
                }}
                className="group relative px-8 py-3 border border-white text-white font-hero font-bold tracking-wider hover:bg-white hover:text-black transition-colors clip-angled"
            >
                TRANSMIT DATA
            </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
