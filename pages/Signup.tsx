
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface SignupProps {
  onSignup: (email: string) => void;
  initialEmail: string;
}

const Signup: React.FC<SignupProps> = ({ onSignup, initialEmail }) => {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup(email);
    navigate('/test');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-beige py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-sage/10 animate-fadeIn">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-user-plus text-white text-xl"></i>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Créez votre compte</h2>
          <p className="text-gray-500 font-light">Dernière étape avant votre évaluation personnalisée.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">Adresse Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-sage focus:bg-white focus:outline-none rounded-2xl transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">Mot de passe</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-sage focus:bg-white focus:outline-none rounded-2xl transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-sage text-white py-5 rounded-2xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl shadow-sage/20"
          >
            Accéder à mon test anti-stress
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-400">
          En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
        </p>
      </div>
    </div>
  );
};

export default Signup;
