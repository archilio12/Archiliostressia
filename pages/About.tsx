
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <section className="py-24 bg-sage/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-8">Notre Histoire</h1>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Archiliostressia est né d'une conviction simple : la gestion du stress ne devrait pas être un luxe, mais une compétence accessible à tous, à tout moment.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Nature and Calm"
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">Pourquoi Archiliostressia est différent ?</h2>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-sage mb-2">Omniprésence</h4>
                  <p className="text-gray-600 font-light">Nous ne vous demandons pas de vous isoler dans un temple. Nous vous donnons les outils pour rester calme au milieu du chaos urbain ou professionnel.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-sage mb-2">Simplicité Radical</h4>
                  <p className="text-gray-600 font-light">Nos exercices sont conçus pour être réalisés sans matériel, sans vêtements spéciaux et souvent sans que personne autour de vous ne s'en aperçoive.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-sage mb-2">Basé sur la Science</h4>
                  <p className="text-gray-600 font-light">Toutes nos méthodes s'appuient sur les neurosciences et la psychologie positive pour garantir des résultats mesurables.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">Notre Mission & Vision</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-3xl shadow-sm">
              <div className="w-16 h-16 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-bullseye text-sage text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Mission</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Démocratiser la résilience émotionnelle et offrir un refuge mental instantané à chaque individu moderne faisant face aux pressions de notre époque.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-sm">
              <div className="w-16 h-16 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-eye text-sage text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Vision</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Créer un monde où chacun possède l'autonomie nécessaire pour réguler ses propres émotions et cultiver une paix intérieure durable, peu importe les circonstances.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
