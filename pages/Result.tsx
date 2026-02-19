
import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { StressLevel } from '../types';

const Result: React.FC = () => {
  const location = useLocation();
  const score = location.state?.score || 0;
  const [breathingStep, setBreathingStep] = useState<'In' | 'Hold' | 'Out'>('In');
  const [timer, setTimer] = useState(4);

  // Breathing Cycle Animation Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (breathingStep === 'In') { setBreathingStep('Hold'); return 7; }
          if (breathingStep === 'Hold') { setBreathingStep('Out'); return 8; }
          if (breathingStep === 'Out') { setBreathingStep('In'); return 4; }
          return 4;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [breathingStep]);

  const getLevel = (s: number) => {
    if (s < 30) return { label: StressLevel.Low, color: 'text-green-500', bg: 'bg-green-500', msg: "Félicitations ! Votre niveau de stress est très bas. Continuez à prendre soin de vous." };
    if (s < 60) return { label: StressLevel.Moderate, color: 'text-yellow-500', bg: 'bg-yellow-500', msg: "Votre stress est modéré. Quelques micro-pauses régulières vous feraient le plus grand bien." };
    if (s < 85) return { label: StressLevel.High, color: 'text-orange-500', bg: 'bg-orange-500', msg: "Attention, votre stress est élevé. Il est temps de mettre en place des techniques de relaxation quotidiennes." };
    return { label: StressLevel.Extreme, color: 'text-red-500', bg: 'bg-red-500', msg: "Niveau critique. Votre corps et votre esprit ont besoin d'un repos immédiat. N'hésitez pas à consulter un professionnel." };
  };

  const level = getLevel(score);

  return (
    <div className="bg-beige min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Score Header */}
        <div className="bg-white rounded-[3rem] p-10 md:p-16 text-center shadow-xl shadow-sage/5 animate-fadeIn">
          <h1 className="text-3xl font-bold mb-8">Votre Résultat</h1>
          <div className="relative inline-block mb-8">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
              <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={552.92} strokeDashoffset={552.92 - (552.92 * score) / 100} className={`${level.color} transition-all duration-1000 ease-out`} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold">{Math.round(score)}%</span>
              <span className={`text-xs font-bold uppercase tracking-widest ${level.color}`}>{level.label}</span>
            </div>
          </div>
          <p className="text-xl text-gray-700 font-light max-w-xl mx-auto mb-10">
            {level.msg}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/programme" className="bg-sage text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-sage/20 hover:scale-105 transition-all">
              Découvrir mon programme
            </Link>
            <button className="border-2 border-sage text-sage px-8 py-4 rounded-full font-bold hover:bg-sage hover:text-white transition-all">
              Recevoir le bilan complet
            </button>
          </div>
        </div>

        {/* Immediate Exercise Section */}
        <div className="bg-sage text-white rounded-[3rem] p-10 md:p-16 overflow-hidden relative">
          <div className="relative z-10 text-center space-y-8">
            <h2 className="text-2xl md:text-4xl font-serif font-bold italic">Un instant de calme immédiat...</h2>
            <p className="opacity-90 font-light">Suivez le rythme de ce cercle pour calmer votre système nerveux.</p>
            
            <div className="flex flex-col items-center justify-center py-8">
              <div className={`w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-white/30 flex items-center justify-center relative transition-all duration-[4000ms] ${breathingStep === 'In' ? 'scale-125 bg-white/20' : breathingStep === 'Out' ? 'scale-90 bg-white/5' : 'scale-125 bg-white/10'}`}>
                <div className="text-center">
                  <span className="block text-2xl md:text-3xl font-bold tracking-widest uppercase mb-1">
                    {breathingStep === 'In' ? 'Inspirez' : breathingStep === 'Hold' ? 'Bloquez' : 'Expirez'}
                  </span>
                  <span className="text-xl opacity-80">{timer}s</span>
                </div>
              </div>
            </div>

            <p className="text-sm opacity-70 italic">Exercice de respiration 4-7-8 • Basé sur la cohérence cardiaque</p>
          </div>
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Result;
