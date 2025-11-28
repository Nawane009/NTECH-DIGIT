import React from 'react';
import { Code, PenTool, Printer, Monitor, Smartphone, Users } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Monitor size={40} />,
      title: "Création de Sites Web",
      description: "Sites vitrines, institutionnels ou e-commerce. Nous développons des plateformes performantes, sécurisées et adaptées à tous les écrans."
    },
    {
      icon: <Smartphone size={40} />,
      title: "Applications Mobiles",
      description: "Conception d'applications Android et iOS natives ou hybrides pour offrir une expérience utilisateur fluide à vos clients."
    },
    {
      icon: <PenTool size={40} />,
      title: "Design Graphique",
      description: "Création de logos, chartes graphiques, flyers, affiches et supports visuels qui captivent votre audience et renforcent votre marque."
    },
    {
      icon: <Printer size={40} />,
      title: "Impression Numérique",
      description: "Service d'impression haute qualité sur tous supports : bâches, vinyles, cartes de visite, t-shirts et gadgets publicitaires."
    },
    {
      icon: <Users size={40} />,
      title: "Marketing Digital",
      description: "Gestion de réseaux sociaux (Community Management), campagnes publicitaires (Facebook Ads, Google Ads) et référencement SEO."
    },
    {
      icon: <Code size={40} />,
      title: "Maintenance & Support",
      description: "Nous assurons la pérennité de vos outils digitaux avec un service de maintenance réactif et des mises à jour régulières."
    }
  ];

  return (
    <div className="pt-20">
      <section className="bg-brand-blue text-white py-20 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nos Services</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">Des solutions complètes pour votre transformation numérique.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <RevealOnScroll key={index} delay={index * 100}>
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-brand-orange transition-all duration-300 h-full hover:shadow-2xl group">
                  <div className="text-brand-orange mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Vous ne trouvez pas ce que vous cherchez ?</h2>
          <p className="text-gray-600 mb-8">Nous proposons également des solutions sur mesure adaptées à vos besoins spécifiques.</p>
          <Link to="/contact" className="bg-brand-orange text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors">
            Contactez-nous pour en discuter
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;