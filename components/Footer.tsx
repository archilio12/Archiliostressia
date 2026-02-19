
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-sage rounded-full flex items-center justify-center">
                <i className="fas fa-leaf text-white text-xs"></i>
              </div>
              <span className="text-xl font-serif font-bold text-gray-900">Archiliostressia</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed font-light">
              Votre sanctuaire digital pour une vie sans stress. Apprenez à respirer et à vous relaxer n'importe où.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-sage transition-all"><i className="fab fa-instagram text-xl"></i></a>
              <a href="#" className="text-gray-400 hover:text-sage transition-all"><i className="fab fa-facebook text-xl"></i></a>
              <a href="#" className="text-gray-400 hover:text-sage transition-all"><i className="fab fa-whatsapp text-xl"></i></a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/test" className="text-gray-500 hover:text-sage transition-colors text-sm">Test Anti-Stress</Link></li>
              <li><Link to="/methodes" className="text-gray-500 hover:text-sage transition-colors text-sm">Méthodes Audio</Link></li>
              <li><Link to="/soutenir" className="text-gray-500 hover:text-sage transition-colors text-sm font-bold">Soutenir le Projet ❤️</Link></li>
              <li><Link to="/blog" className="text-gray-500 hover:text-sage transition-colors text-sm">Blog Bien-être</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-8">Communauté</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-gray-500 hover:text-sage transition-colors text-sm">Nous contacter</Link></li>
              <li><a href="#" className="text-gray-500 hover:text-sage transition-colors text-sm">Espace Membre</a></li>
              <li><a href="#" className="text-gray-500 hover:text-sage transition-colors text-sm">FAQ</a></li>
              <li><a href="#" className="text-gray-500 hover:text-sage transition-colors text-sm">Témoignages</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-8">Conseils Gratuits</h4>
            <p className="text-gray-500 text-sm mb-6 font-light">Recevez votre dose hebdomadaire de sérénité directement par email.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full px-5 py-4 bg-beige/50 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage/50 text-sm"
              />
              <button className="w-full bg-sage text-white py-4 rounded-2xl hover:bg-opacity-90 transition-all text-sm font-bold shadow-xl shadow-sage/10">
                S'inscrire à la newsletter
              </button>
            </form>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Archiliostressia. Fabriqué avec sérénité.
          </p>
          <div className="flex space-x-8 text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-sage">Confidentialité</a>
            <a href="#" className="hover:text-sage">CGU</a>
            <a href="#" className="hover:text-sage">Mentions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
