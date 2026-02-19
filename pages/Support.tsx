
import React from 'react';

const Support: React.FC = () => {
  return (
    <div className="bg-beige min-h-screen py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-[3rem] p-10 md:p-20 text-center shadow-2xl shadow-sage/10 animate-fadeIn">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <i className="fas fa-heart text-red-400 text-3xl animate-pulse"></i>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Soutenez Archiliostressia ❤️</h1>
          <p className="text-lg text-gray-500 font-light leading-relaxed mb-12">
            Si Archiliostressia vous aide à réduire votre stress, vous pouvez soutenir le projet afin de permettre son développement et maintenir l'accès gratuit pour tous.
          </p>

          <div className="space-y-8">
            <a
              href="https://www.paypal.com/paypalme/your-link-here?amount=5&currency_code=EUR" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-4 bg-[#0070ba] text-white px-12 py-6 rounded-2xl text-xl font-bold hover:scale-[1.05] active:scale-[0.98] transition-all shadow-xl shadow-blue-200"
            >
              <i className="fab fa-paypal text-2xl"></i>
              <span>Faire un don via PayPal</span>
            </a>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 font-medium">
              <span className="flex items-center"><i className="fas fa-lock mr-2 text-sage"></i> Paiement sécurisé</span>
              <span className="flex items-center"><i className="fas fa-hand-holding-heart mr-2 text-sage"></i> Don libre</span>
              <span className="flex items-center"><i className="fas fa-ban mr-2 text-sage"></i> Aucun abonnement</span>
            </div>

            <div className="pt-12 border-t border-gray-100">
              <p className="text-sm text-gray-400">
                Contact pour le don : <span className="text-gray-900 font-bold">asseguegepab@gmail.com</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-gray-500 font-light">
          <p>Merci pour votre générosité. Chaque contribution, petite ou grande, compte énormément.</p>
        </div>
      </div>
    </div>
  );
};

export default Support;
