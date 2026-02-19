
import React from 'react';

const BlogCard: React.FC<{ title: string; excerpt: string; date: string; image: string; tag: string }> = ({ title, excerpt, date, image, tag }) => (
  <article className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
    <div className="h-56 overflow-hidden relative">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-sage text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
        {tag}
      </span>
    </div>
    <div className="p-8">
      <p className="text-gray-400 text-xs mb-3">{date}</p>
      <h3 className="text-xl font-bold mb-4 hover:text-sage transition-colors cursor-pointer">{title}</h3>
      <p className="text-gray-600 text-sm font-light leading-relaxed mb-6">
        {excerpt}
      </p>
      <a href="#" className="text-sage font-bold text-sm uppercase tracking-widest flex items-center group">
        Lire la suite <i className="fas fa-arrow-right ml-2 group-hover:translate-x-2 transition-transform"></i>
      </a>
    </div>
  </article>
);

const Blog: React.FC = () => {
  const articles = [
    {
      title: "Comprendre le cortisol : l'hormone du stress",
      excerpt: "Comment nos habitudes modernes dérèglent notre horloge biologique et quoi faire pour y remédier.",
      date: "12 Octobre 2023",
      image: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tag: "Science"
    },
    {
      title: "5 plantes pour réduire l'anxiété naturellement",
      excerpt: "Découvrez les bienfaits de l'aromathérapie et des tisanes pour accompagner votre routine bien-être.",
      date: "05 Octobre 2023",
      image: "https://images.unsplash.com/photo-1541441712218-360e5be5927e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tag: "Astuces"
    },
    {
      title: "Gérer le stress en open-space : nos solutions",
      excerpt: "Bruit, interruptions, pression sociale... Comment se créer une bulle de sérénité au bureau.",
      date: "28 Septembre 2023",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      tag: "Travail"
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Ressources & Conseils</h1>
          <p className="text-gray-500 font-light text-lg">Approfondissez vos connaissances sur le bien-être mental.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {articles.map((article, idx) => (
            <BlogCard key={idx} {...article} />
          ))}
        </div>

        <div className="mt-24 text-center">
          <button className="bg-sage text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-sage/20">
            Voir tous les articles
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
