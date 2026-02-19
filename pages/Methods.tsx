
import React, { useState } from 'react';

interface MethodCardProps {
  icon: string;
  title: string;
  duration: string;
  description: string;
  category: string;
}

const MethodCard: React.FC<MethodCardProps> = ({ icon, title, duration, description, category }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
    <div className="flex justify-between items-start mb-6">
      <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center">
        <i className={`fas ${icon} text-sage text-xl`}></i>
      </div>
      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-full">
        {category}
      </span>
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-sage font-medium text-sm mb-4 flex items-center">
      <i className="far fa-clock mr-2"></i> {duration}
    </p>
    <p className="text-gray-600 text-sm leading-relaxed mb-6">
      {description}
    </p>
    <button className="w-full py-3 border border-sage text-sage rounded-xl hover:bg-sage hover:text-white transition-colors text-sm font-bold uppercase tracking-wider">
      Lancer l'exercice
    </button>
  </div>
);

const Methods: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const methods = [
    { icon: 'fa-wind', title: 'Respiration 4-7-8', duration: '3 minutes', description: 'Une technique de respiration apaisante pour s\'endormir ou calmer une anxiété forte.', category: 'Respiration' },
    { icon: 'fa-walking', title: 'Marche Consciente', duration: '5 minutes', description: 'Reconnectez-vous à vos sens en marchant, même sur de courtes distances.', category: 'Exercice Rapide' },
    { icon: 'fa-cloud', title: 'Méditation Montagne', duration: '10 minutes', description: 'Une méditation pour ancrer votre esprit et vous sentir stable face aux tempêtes de la vie.', category: 'Méditation' },
    { icon: 'fa-leaf', title: 'Scan Corporel Flash', duration: '2 minutes', description: 'Identifiez et relâchez les tensions musculaires accumulées pendant le travail.', category: 'Exercice Rapide' },
    { icon: 'fa-laptop', title: 'Stop Technologique', duration: '1 minute', description: 'Une micro-pause pour reposer vos yeux et votre cerveau devant l\'écran.', category: 'Conseil' },
    { icon: 'fa-users', title: 'Écoute Active', duration: 'Libre', description: 'Apprenez à gérer les conflits sociaux en recentrant votre attention sur l\'autre.', category: 'Conseil' },
  ];

  const categories = ['All', 'Respiration', 'Exercice Rapide', 'Méditation', 'Conseil'];

  const filteredMethods = filter === 'All' ? methods : methods.filter(m => m.category === filter);

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Nos Méthodes</h1>
          <p className="max-w-2xl mx-auto text-gray-500 font-light text-lg">
            Explorez notre bibliothèque de techniques validées scientifiquement pour un apaisement immédiat ou durable.
          </p>
        </header>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-sage text-white shadow-lg shadow-sage/30'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat === 'All' ? 'Toutes les méthodes' : cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMethods.map((method, idx) => (
            <MethodCard key={idx} {...method} />
          ))}
        </div>

        {/* Situations Specific */}
        <section className="mt-24 bg-white rounded-[3rem] p-12 shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Conseils pour situations spécifiques</h2>
              <p className="text-gray-600 mb-8 font-light leading-relaxed">
                Le stress ne se manifeste pas de la même manière lors d'un examen, d'une présentation importante ou d'une dispute. Nous avons conçu des protocoles adaptés à chaque contexte.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-beige rounded-2xl">
                  <h4 className="font-bold mb-2">Au Travail</h4>
                  <p className="text-xs text-gray-500">Gérer l'urgence et les interruptions.</p>
                </div>
                <div className="p-4 bg-beige rounded-2xl">
                  <h4 className="font-bold mb-2">Examens</h4>
                  <p className="text-xs text-gray-500">Optimiser la mémoire et le calme.</p>
                </div>
                <div className="p-4 bg-beige rounded-2xl">
                  <h4 className="font-bold mb-2">Conflits</h4>
                  <p className="text-xs text-gray-500">Désamorcer les tensions relationnelles.</p>
                </div>
                <div className="p-4 bg-beige rounded-2xl">
                  <h4 className="font-bold mb-2">Transports</h4>
                  <p className="text-xs text-gray-500">Rester zen malgré les retards.</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Meditation"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Methods;
