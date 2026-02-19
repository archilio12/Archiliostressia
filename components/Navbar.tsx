
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isAuthenticated, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Méthodes', path: '/methodes' },
    { name: 'Soutenir', path: '/soutenir' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/90 backdrop-blur-lg sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-sage rounded-full flex items-center justify-center shadow-lg shadow-sage/20">
                <i className="fas fa-leaf text-white"></i>
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-gray-900">Archiliostressia</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  isActive(link.path)
                    ? 'text-sage font-bold'
                    : 'text-gray-500 hover:text-sage transition-colors'
                } py-2 text-sm font-medium tracking-wide`}
              >
                {link.name}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/test" className="text-sage font-bold bg-sage/10 px-4 py-2 rounded-xl text-sm hover:bg-sage/20 transition-all">
                  Mon Test
                </Link>
                <button onClick={onLogout} className="text-gray-400 hover:text-red-400 text-sm">
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link
                to="/"
                className="bg-sage text-white px-6 py-3 rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-xl shadow-sage/20 text-sm font-bold"
              >
                Commencer
              </Link>
            )}
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-sage focus:outline-none"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 animate-fadeIn">
          <div className="px-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-4 rounded-2xl text-base font-bold ${
                  isActive(link.path) ? 'bg-sage/10 text-sage' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {!isAuthenticated && (
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="block w-full bg-sage text-white px-4 py-4 rounded-2xl text-center font-bold shadow-lg"
              >
                Commencer gratuitement
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
