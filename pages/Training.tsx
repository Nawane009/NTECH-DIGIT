import React from 'react';
import { Calendar, Clock, Award, Check } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import { Link } from 'react-router-dom';

const Training: React.FC = () => {
  const courses = [
    {
      title: "Développement Web Fullstack",
      duration: "6 Mois",
      level: "Débutant à Intermédiaire",
      modules: ["HTML/CSS/JS", "React JS", "Node.js", "Base de données", "Déploiement"],
      image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Graphisme & Design",
      duration: "3 Mois",
      level: "Tous niveaux",
      modules: ["Photoshop", "Illustrator", "Indesign", "Théorie des couleurs", "Branding"],
      image: "https://images.unsplash.com/photo-1626785774573-4b799312c95d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Marketing Digital",
      duration: "2 Mois",
      level: "Intermédiaire",
      modules: ["Stratégie Social Media", "Facebook Ads", "SEO/SEA", "Copywriting", "Analytics"],
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="pt-20">
      <section className="bg-gray-900 text-white py-20 relative">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b955?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Formation Afrique" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nos Formations</h1>
          <p className="text-xl text-gray-300 max-w-2xl">Investissez dans votre avenir. Acquérez des compétences pratiques très demandées sur le marché.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {courses.map((course, idx) => (
              <RevealOnScroll key={idx} delay={idx * 150}>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:transform hover:scale-105 transition-transform duration-300 border border-gray-100">
                  <div className="h-48 overflow-hidden">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-center mb-4">
                      <span className="bg-brand-orange/10 text-brand-orange px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Certifiant</span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock size={14} className="mr-1" /> {course.duration}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{course.title}</h3>
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 uppercase">Modules Clés :</h4>
                      <ul className="space-y-2">
                        {course.modules.map((mod, i) => (
                          <li key={i} className="flex items-center text-gray-600 text-sm">
                            <Check size={16} className="text-green-500 mr-2" /> {mod}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link to="/contact" className="block w-full bg-brand-blue text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors">
                      S'inscrire
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Pourquoi se former chez NTECH DIGIT ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Pratique Intensive", desc: "80% de pratique, 20% de théorie. Vous apprenez en faisant." },
              { title: "Mentorat", desc: "Suivi personnalisé par des experts en activité." },
              { title: "Projets Réels", desc: "Travaillez sur de vrais projets d'agence pour votre portfolio." },
              { title: "Réseau", desc: "Intégrez une communauté dynamique de créatifs et tech." }
            ].map((item, i) => (
              <div key={i} className="text-center p-6 border rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-brand-orange/10 text-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award size={32} />
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Training;