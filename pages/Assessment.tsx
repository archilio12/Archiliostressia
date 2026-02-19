
import React, { useState } from 'react';
import { StressLevel, Context, AssessmentData, Recommendation } from '../types';
import { getPersonalizedRecommendations } from '../geminiService';

const Assessment: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AssessmentData>({
    stressLevel: StressLevel.Moderate,
    context: Context.Home,
    mainSymptoms: []
  });
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const symptomsList = [
    'Palpitations', 'Tensions musculaires', 'Anxiété',
    'Difficulté de concentration', 'Fatigue', 'Sommeil perturbé',
    'Irritabilité', 'Maux de tête'
  ];

  const handleSymptomToggle = (symptom: string) => {
    setData(prev => ({
      ...prev,
      mainSymptoms: prev.mainSymptoms.includes(symptom)
        ? prev.mainSymptoms.filter(s => s !== symptom)
        : [...prev.mainSymptoms, symptom]
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    const recs = await getPersonalizedRecommendations(data);
    setRecommendations(recs);
    setLoading(false);
    setStep(4);
  };

  return (
    <div className="bg-beige min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4">
        {step < 4 && (
          <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl">
            <div className="flex justify-between items-center mb-10">
              <h1 className="text-2xl font-bold">Votre Évaluation</h1>
              <span className="text-gray-400 font-bold">Étape {step} sur 3</span>
            </div>

            {step === 1 && (
              <div className="space-y-8 animate-fadeIn">
                <h2 className="text-xl font-light text-gray-600">Comment évalueriez-vous votre niveau de stress actuel ?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.values(StressLevel).map((level) => (
                    <button
                      key={level}
                      onClick={() => {
                        setData({ ...data, stressLevel: level });
                        setStep(2);
                      }}
                      className={`p-6 rounded-2xl text-left transition-all ${
                        data.stressLevel === level ? 'bg-sage text-white shadow-lg' : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <span className="block text-lg font-bold">{level}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-fadeIn">
                <h2 className="text-xl font-light text-gray-600">Dans quel contexte vous trouvez-vous ?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.values(Context).map((ctx) => (
                    <button
                      key={ctx}
                      onClick={() => {
                        setData({ ...data, context: ctx });
                        setStep(3);
                      }}
                      className={`p-6 rounded-2xl text-left transition-all ${
                        data.context === ctx ? 'bg-sage text-white shadow-lg' : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <span className="block text-lg font-bold">{ctx}</span>
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(1)} className="text-gray-400 text-sm hover:underline">Retour</button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-fadeIn">
                <h2 className="text-xl font-light text-gray-600">Quels sont vos symptômes principaux ?</h2>
                <div className="flex flex-wrap gap-3">
                  {symptomsList.map((symptom) => (
                    <button
                      key={symptom}
                      onClick={() => handleSymptomToggle(symptom)}
                      className={`px-4 py-2 rounded-full border transition-all ${
                        data.mainSymptoms.includes(symptom)
                          ? 'bg-sage border-sage text-white'
                          : 'border-gray-200 text-gray-600 hover:border-sage hover:text-sage'
                      }`}
                    >
                      {symptom}
                    </button>
                  ))}
                </div>
                <div className="pt-6 flex flex-col space-y-4">
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center"
                  >
                    {loading ? (
                      <><i className="fas fa-circle-notch fa-spin mr-2"></i> Analyse en cours...</>
                    ) : 'Voir mes recommandations'}
                  </button>
                  <button onClick={() => setStep(2)} className="text-gray-400 text-sm hover:underline">Retour</button>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Vos recommandations</h1>
              <p className="text-gray-500 font-light">
                Basé sur votre situation ({data.stressLevel}, {data.context}).
              </p>
            </div>

            {recommendations.length > 0 ? (
              recommendations.map((rec, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-20 h-20 bg-sage/10 rounded-2xl flex items-center justify-center shrink-0">
                    <i className={`fas ${
                      rec.type === 'breathing' ? 'fa-wind' :
                      rec.type === 'meditation' ? 'fa-cloud' :
                      rec.type === 'exercise' ? 'fa-bolt' : 'fa-lightbulb'
                    } text-sage text-2xl`}></i>
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold">{rec.title}</h3>
                      <span className="text-sage text-sm font-medium">{rec.duration}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed font-light mb-6">
                      {rec.description}
                    </p>
                    <button className="bg-sage text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-opacity-90 transition-all">
                      Essayer cet exercice
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-12 text-center rounded-3xl">
                <p className="text-gray-500 italic">Nous n'avons pas pu générer de recommandations. Veuillez réessayer.</p>
                <button onClick={() => setStep(1)} className="mt-4 text-sage hover:underline">Recommencer le test</button>
              </div>
            )}

            <div className="text-center pt-8">
              <button
                onClick={() => setStep(1)}
                className="text-gray-500 hover:text-sage transition-colors underline"
              >
                Refaire une évaluation
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assessment;
