
import React, { useState } from 'react';
import { ArtStyle, CoupleData } from '../types';

interface Props {
  onSubmit: (data: CoupleData) => void;
  isLoading: boolean;
}

const CoupleForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [person1, setPerson1] = useState('');
  const [person2, setPerson2] = useState('');
  const [style, setStyle] = useState<ArtStyle>(ArtStyle.REALISTIC);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!person1 || !person2) return;
    onSubmit({ person1, person2, style });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-2">
        <label className="block text-xs font-hero tracking-widest text-[#E62429] uppercase mb-1">Subject Alpha</label>
        <input
          type="text"
          value={person1}
          onChange={(e) => setPerson1(e.target.value)}
          placeholder="DESCRIPTION..."
          className="w-full bg-slate-800 border-b-2 border-slate-600 text-white px-4 py-3 focus:outline-none focus:border-[#E62429] focus:bg-slate-700 transition-colors font-mono placeholder-slate-500 uppercase rounded-t-sm"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-hero tracking-widest text-[#E62429] uppercase mb-1">Subject Beta</label>
        <input
          type="text"
          value={person2}
          onChange={(e) => setPerson2(e.target.value)}
          placeholder="DESCRIPTION..."
          className="w-full bg-slate-800 border-b-2 border-slate-600 text-white px-4 py-3 focus:outline-none focus:border-[#E62429] focus:bg-slate-700 transition-colors font-mono placeholder-slate-500 uppercase rounded-t-sm"
          required
        />
      </div>

      <div className="md:col-span-2 space-y-4">
        <label className="block text-xs font-hero tracking-widest text-[#E62429] uppercase">Visual Style Protocol</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.values(ArtStyle).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStyle(s)}
              className={`relative py-3 px-2 text-sm font-bold uppercase tracking-wider clip-angled transition-all duration-200 border-l-4 ${
                style === s
                  ? 'bg-[#E62429] text-white border-white shadow-[0_0_15px_rgba(230,36,41,0.5)]'
                  : 'bg-slate-800 text-slate-400 border-slate-600 hover:bg-slate-700 hover:text-white hover:border-[#E62429]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="md:col-span-2 pt-6 flex justify-center">
        <button
          type="submit"
          disabled={isLoading || !person1 || !person2}
          className={`group relative w-full md:w-2/3 h-14 clip-skew transition-all duration-300 ${
            isLoading
              ? 'bg-slate-600 cursor-not-allowed'
              : 'bg-[#E62429] hover:bg-[#c21c21] active:scale-95 shadow-[0_0_20px_rgba(230,36,41,0.4)]'
          }`}
        >
            <div className="clip-skew-text flex items-center justify-center w-full h-full text-white font-hero text-xl tracking-widest">
                {isLoading ? (
                    <span className="flex items-center gap-3">
                         <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                         </svg>
                        PROCESSING...
                    </span>
                ) : (
                    <>
                        ASSEMBLE COUPLE <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </>
                )}
            </div>
        </button>
      </div>
    </form>
  );
};

export default CoupleForm;
