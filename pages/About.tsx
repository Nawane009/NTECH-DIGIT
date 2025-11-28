import React from 'react';
import { CheckCircle } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-gray-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Team NTECH Collaboration" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Qui Sommes-Nous ?</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Une équipe passionnée dédiée à l'excellence numérique en Afrique.</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <RevealOnScroll>
              <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Notre Mission - Collaboration" className="rounded-2xl shadow-2xl" />
            </RevealOnScroll>
            
            <RevealOnScroll delay={200}>
              <span className="text-brand-orange font-bold uppercase tracking-wider text-sm">Notre Histoire</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">L'agence de référence pour les PME africaines</h2>
              <p className="text-gray-600 mb-6 text-lg">
                Fondée avec la conviction que le numérique est le levier de croissance le plus puissant pour l'Afrique, NTECH DIGIT s'efforce de fournir des services de classe mondiale adaptés au contexte local.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-brand-orange mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-gray-900">Notre Mission</h4>
                    <p className="text-gray-600">Accompagner la transformation digitale des entreprises et former la prochaine génération de talents tech.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-brand-orange mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-gray-900">Notre Vision</h4>
                    <p className="text-gray-600">Devenir le partenaire incontournable de l'innovation numérique au Bénin et dans la sous-région.</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Nos Valeurs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Innovation", text: "Nous restons à la pointe de la technologie pour offrir des solutions modernes." },
              { title: "Excellence", text: "Chaque pixel, chaque ligne de code compte. Nous visons la perfection." },
              { title: "Engagement", text: "Votre réussite est la nôtre. Nous nous investissons totalement dans vos projets." }
            ].map((val, idx) => (
              <RevealOnScroll key={idx} delay={idx * 100}>
                <div className="bg-white p-8 rounded-xl shadow-md text-center hover:-translate-y-2 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-brand-blue mb-4">{val.title}</h3>
                  <p className="text-gray-600">{val.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Notre Équipe</h2>
            <p className="text-gray-600 mt-4">Des experts passionnés à votre service.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Kodjo A.", role: "Fondateur & CEO", img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
              { name: "Sarah B.", role: "Directrice Artistique", img: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
              { name: "Emmanuel D.", role: "Lead Développeur", img: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
              { name: "Grace M.", role: "Responsable Formation", img: "https://images.unsplash.com/photo-1590650153855-d9e808231d41?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" }
            ].map((member, idx) => (
              <RevealOnScroll key={idx} delay={idx * 100}>
                <div className="group text-center">
                  <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-brand-blue/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <p className="text-white font-medium">Expert en son domaine</p>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-brand-orange font-medium">{member.role}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;