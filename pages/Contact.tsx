
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-8">Nous contacter</h1>
            <p className="text-xl text-gray-500 font-light leading-relaxed mb-12">
              Une question ? Besoin d’aide ? Nous sommes à votre écoute pour vous accompagner dans votre démarche de bien-être.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-sage/10 text-sage rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-sage group-hover:text-white transition-all">
                  <i className="fab fa-whatsapp text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">WhatsApp / Téléphone</h4>
                  <a href="tel:+2290141139383" className="text-gray-500 hover:text-sage">+229 01 41 13 93 83</a>
                </div>
              </div>
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 bg-sage/10 text-sage rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-sage group-hover:text-white transition-all">
                  <i className="fas fa-envelope text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email de contact</h4>
                  <a href="mailto:asseguegepab@gmail.com" className="text-gray-500 hover:text-sage">asseguegepab@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="mt-16 bg-beige p-8 rounded-3xl border border-gray-100">
              <h4 className="font-bold mb-4 flex items-center"><i className="fas fa-info-circle mr-2 text-sage"></i> Informations</h4>
              <p className="text-sm text-gray-600 font-light">
                Nous répondons généralement en moins de 24h ouvrées. Pour les urgences, privilégiez WhatsApp.
              </p>
            </div>
          </div>

          <div className="bg-beige p-10 md:p-16 rounded-[3rem] shadow-xl shadow-sage/5">
            {submitted ? (
              <div className="text-center py-20 animate-fadeIn">
                <div className="w-20 h-20 bg-sage rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-sage/20">
                  <i className="fas fa-check text-white text-3xl"></i>
                </div>
                <h3 className="text-2xl font-bold mb-4">Message envoyé !</h3>
                <p className="text-gray-500 font-light">Merci pour votre message, nous vous répondrons rapidement.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-sage font-bold hover:underline">Envoyer un autre message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700 ml-1">Nom complet</label>
                  <input
                    type="text"
                    required
                    className="w-full px-6 py-4 bg-white border border-transparent focus:border-sage focus:outline-none rounded-2xl shadow-sm transition-all"
                    placeholder="Votre nom"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700 ml-1">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-6 py-4 bg-white border border-transparent focus:border-sage focus:outline-none rounded-2xl shadow-sm transition-all"
                    placeholder="votre@email.com"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                  <textarea
                    rows={5}
                    required
                    className="w-full px-6 py-4 bg-white border border-transparent focus:border-sage focus:outline-none rounded-2xl shadow-sm transition-all"
                    placeholder="Comment pouvons-nous vous aider ?"
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-sage text-white py-5 rounded-2xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl shadow-sage/20">
                  Envoyer
                </button>
                <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center">
                  <i className="fas fa-shield-alt mr-2 text-sage"></i> Protection anti-spam activée
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
