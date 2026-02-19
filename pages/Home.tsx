
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface HomeProps {
  onEmailSubmit: (email: string) => void;
  isAuthenticated: boolean;
}

const Home: React.FC<HomeProps> = ({ onEmailSubmit, isAuthenticated }) => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onEmailSubmit(email);
      navigate('/signup');
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-beige">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Zen background"
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              Réduisez votre stress en <span className="text-sage italic">3 minutes</span>, où que vous soyez.
            </h1>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Découvrez votre niveau de stress et recevez une méthode personnalisée immédiatement.
            </p>

            {!isAuthenticated ? (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                <div className="relative group">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre adresse email"
                    className="w-full px-8 py-5 rounded-full text-lg border-2 border-transparent focus:border-sage focus:outline-none shadow-xl transition-all"
                  />
                  <button
                    type="submit"
                    className="w-full mt-4 bg-sage text-white px-8 py-5 rounded-full text-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-sage/40"
                  >
                    Commencer gratuitement
                  </button>
                </div>
                <p className="text-sm text-gray-500 font-medium">
                  <i className="fas fa-shield-alt mr-2"></i> Gratuit • Rapide • Sans engagement
                </p>
              </form>
            ) : (
              <div className="pt-4">
                <Link
                  to="/test"
                  className="inline-block bg-sage text-white px-10 py-5 rounded-full text-xl font-bold hover:scale-[1.02] transition-all shadow-2xl shadow-sage/40"
                >
                  Accéder à mon test anti-stress
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-12 text-gray-400 opacity-60">
          <div className="flex items-center space-x-2"><i className="fas fa-heartbeat text-2xl"></i> <span className="font-bold uppercase tracking-tighter">Bien-être</span></div>
          <div className="flex items-center space-x-2"><i className="fas fa-brain text-2xl"></i> <span className="font-bold uppercase tracking-tighter">Sérénité</span></div>
          <div className="flex items-center space-x-2"><i className="fas fa-leaf text-2xl"></i> <span className="font-bold uppercase tracking-tighter">Naturel</span></div>
          <div className="flex items-center space-x-2"><i className="fas fa-check-circle text-2xl"></i> <span className="font-bold uppercase tracking-tighter">Approuvé</span></div>
        </div>
      </section>

      {/* Methods Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-sage/10 text-sage rounded-2xl flex items-center justify-center mx-auto">
                <i className="fas fa-mobile-alt text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold">Mobile First</h3>
              <p className="text-gray-500 font-light">Accédez à vos exercices depuis votre téléphone, n'importe où.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-sage/10 text-sage rounded-2xl flex items-center justify-center mx-auto">
                <i className="fas fa-bolt text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold">Action Immédiate</h3>
              <p className="text-gray-500 font-light">Des solutions qui fonctionnent en moins de 3 minutes.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-sage/10 text-sage rounded-2xl flex items-center justify-center mx-auto">
                <i className="fas fa-user-check text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold">Personnalisé</h3>
              <p className="text-gray-500 font-light">Chaque recommandation est adaptée à votre niveau actuel.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
