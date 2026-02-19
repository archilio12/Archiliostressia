
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Question } from '../types';

const questions: Question[] = [
  { id: 1, text: "Comment évaluez-vous la qualité de votre sommeil ces derniers jours ?", options: [{ text: "Très bonne", value: 1 }, { text: "Correcte", value: 2 }, { text: "Difficile", value: 3 }, { text: "Insomnies fréquentes", value: 4 }] },
  { id: 2, text: "Ressentez-vous des tensions physiques (nuque, dos, mâchoire) ?", options: [{ text: "Jamais", value: 1 }, { text: "Rarement", value: 2 }, { text: "Souvent", value: 3 }, { text: "En permanence", value: 4 }] },
  { id: 3, text: "Avez-vous du mal à vous concentrer sur une seule tâche ?", options: [{ text: "Pas du tout", value: 1 }, { text: "Un peu", value: 2 }, { text: "Beaucoup", value: 3 }, { text: "C'est impossible", value: 4 }] },
  { id: 4, text: "Votre charge de travail vous semble-t-elle gérable ?", options: [{ text: "Tout à fait", value: 1 }, { text: "Globalement oui", value: 2 }, { text: "C'est limite", value: 3 }, { text: "Je suis submergé(e)", value: 4 }] },
  { id: 5, text: "Comment est votre humeur générale ?", options: [{ text: "Calme et serein", value: 1 }, { text: "Stable", value: 2 }, { text: "Irritable", value: 3 }, { text: "Anxieux/Anxieuse", value: 4 }] },
  { id: 6, text: "Prenez-vous le temps de faire des pauses sans écran ?", options: [{ text: "Plusieurs fois par jour", value: 1 }, { text: "Une fois par jour", value: 2 }, { text: "Rarement", value: 3 }, { text: "Presque jamais", value: 4 }] },
  { id: 7, text: "Ressentez-vous des palpitations ou une respiration courte ?", options: [{ text: "Jamais", value: 1 }, { text: "Parfois", value: 2 }, { text: "Fréquemment", value: 3 }, { text: "Quotidiennement", value: 4 }] },
  { id: 8, text: "Vos pensées tournent-elles en boucle (rumination) ?", options: [{ text: "Non", value: 1 }, { text: "Occasionnellement", value: 2 }, { text: "Souvent", value: 3 }, { text: "Sans arrêt", value: 4 }] },
  { id: 9, text: "Avez-vous perdu de l'intérêt pour vos activités habituelles ?", options: [{ text: "Pas du tout", value: 1 }, { text: "Un peu", value: 2 }, { text: "Pas mal", value: 3 }, { text: "Totalement", value: 4 }] },
  { id: 10, text: "Comment gérez-vous les imprévus ?", options: [{ text: "Avec calme", value: 1 }, { text: "Normalement", value: 2 }, { text: "Avec difficulté", value: 3 }, { text: "C'est la panique", value: 4 }] },
];

const StressTest: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  const handleAnswer = (value: number) => {
    const newScore = score + value;
    if (currentIdx < questions.length - 1) {
      setScore(newScore);
      setCurrentIdx(currentIdx + 1);
    } else {
      // Finalize
      const finalScore = (newScore / (questions.length * 4)) * 100;
      navigate('/result', { state: { score: finalScore } });
    }
  };

  const currentQuestion = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-soft-blue/30 py-12 px-4 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sage font-bold uppercase tracking-widest text-xs">Question {currentIdx + 1} / {questions.length}</span>
            <span className="text-gray-400 text-xs font-bold">{Math.round(progress)}% complété</span>
          </div>
          <div className="h-2 w-full bg-white rounded-full overflow-hidden">
            <div
              className="h-full bg-sage transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-sage/5 animate-fadeIn">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-10 leading-tight">
            {currentQuestion.text}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option.value)}
                className="w-full text-left px-8 py-5 rounded-2xl bg-gray-50 hover:bg-sage hover:text-white border border-transparent hover:border-sage transition-all duration-200 group flex items-center justify-between"
              >
                <span className="text-lg font-medium">{option.text}</span>
                <i className="fas fa-chevron-right opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all"></i>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-gray-400 text-sm italic">
          Respirez profondément entre chaque question...
        </p>
      </div>
    </div>
  );
};

export default StressTest;
