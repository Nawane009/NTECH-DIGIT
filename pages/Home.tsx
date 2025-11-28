import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Palette, Printer, Rocket } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center bg-gray-900 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Bureau Agence Digitale Afrique" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 to-brand-orange/40 mix-blend-multiply"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white pt-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight fade-in-up" style={{ animationDelay: '0.2s' }}>
              Transformez Votre Vision en <span className="text-brand-orange">Réalité Digitale</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl fade-in-up" style={{ animationDelay: '0.4s' }}>
              NTECH DIGIT accompagne les entreprises et les talents en Afrique avec des solutions web innovantes, un design percutant et des formations d'excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 fade-in-up" style={{ animationDelay: '0.6s' }}>
              <Link to="/services" className="bg-brand-orange hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:translate-y-[-2px] shadow-lg text-center">
                Découvrir nos services
              </Link>
              <Link to="/contact" className="bg-transparent border-2 border-white hover:bg-white hover:text-brand-blue text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all text-center">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-brand-blue py-10 text-white relative z-20 -mt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '5+', label: 'Années d\'expérience' },
              { number: '100+', label: 'Projets livrés' },
              { number: '500+', label: 'Apprenants formés' },
              { number: '98%', label: 'Clients satisfaits' },
            ].map((stat, idx) => (
              <div key={idx} className="p-4">
                <div className="text-3xl md:text-4xl font-bold text-brand-orange mb-1">{stat.number}</div>
                <div className="text-sm md:text-base text-gray-300 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-sm">Ce que nous faisons</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Nos Domaines d'Expertise</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <RevealOnScroll delay={100}>
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border-t-4 border-brand-blue group h-full">
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors">
                  <Code className="text-brand-blue group-hover:text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Développement Web</h3>
                <p className="text-gray-600 mb-6">Sites vitrines, e-commerce et applications web sur mesure pour propulser votre business.</p>
                <Link to="/services" className="text-brand-orange font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  En savoir plus <ArrowRight size={16} />
                </Link>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border-t-4 border-brand-orange group h-full">
                <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-orange transition-colors">
                  <Palette className="text-brand-orange group-hover:text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Design & Branding</h3>
                <p className="text-gray-600 mb-6">Identité visuelle, logos, et supports de communication pour une image de marque inoubliable.</p>
                <Link to="/services" className="text-brand-orange font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  En savoir plus <ArrowRight size={16} />
                </Link>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border-t-4 border-brand-blue group h-full">
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors">
                  <Rocket className="text-brand-blue group-hover:text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Formation Digitale</h3>
                <p className="text-gray-600 mb-6">Des cursus pratiques pour maîtriser les métiers du numérique, adaptés aux réalités du marché.</p>
                <Link to="/training" className="text-brand-orange font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Voir les cours <ArrowRight size={16} />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Featured Project / Portfolio Teaser */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-wider text-sm">Portfolio</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Nos Dernières Réalisations</h2>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-brand-blue font-semibold hover:text-brand-orange transition-colors mt-4 md:mt-0">
              Voir tout le portfolio <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <RevealOnScroll delay={100}>
              <div className="group relative overflow-hidden rounded-xl h-64 md:h-80 shadow-lg cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Développement Web - Projet FinTech" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-brand-orange text-sm font-bold uppercase mb-1">Web App</span>
                  <h3 className="text-white text-xl font-bold">Plateforme FinTech</h3>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <div className="group relative overflow-hidden rounded-xl h-64 md:h-80 shadow-lg cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Branding Corporate" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-brand-orange text-sm font-bold uppercase mb-1">Branding</span>
                  <h3 className="text-white text-xl font-bold">Identité Visuelle Corporate</h3>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <div className="group relative overflow-hidden rounded-xl h-64 md:h-80 shadow-lg cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Formation Digitale" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-brand-orange text-sm font-bold uppercase mb-1">Marketing</span>
                  <h3 className="text-white text-xl font-bold">Campagne Social Media</h3>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/portfolio" className="btn-primary inline-flex items-center gap-2 bg-brand-blue text-white px-6 py-3 rounded-lg">
              Voir tout le portfolio <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Ce que disent nos clients et apprenants</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <RevealOnScroll delay={100}>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <img src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Client Jean K." className="w-14 h-14 rounded-full border-2 border-brand-orange object-cover" />
                  <div>
                    <h4 className="font-bold text-lg">Jean K.</h4>
                    <p className="text-sm text-gray-300">Entrepreneur, Cotonou</p>
                  </div>
                </div>
                <p className="text-gray-200 italic">"NTECH DIGIT a transformé l'image de ma startup. Le site web est rapide, beau et convertit mes visiteurs en clients."</p>
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={200}>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Apprenante Amina S." className="w-14 h-14 rounded-full border-2 border-brand-orange object-cover" />
                  <div>
                    <h4 className="font-bold text-lg">Amina S.</h4>
                    <p className="text-sm text-gray-300">Apprenante, Graphisme</p>
                  </div>
                </div>
                <p className="text-gray-200 italic">"La formation pratique m'a permis de lancer mon activité de freelance en seulement 3 mois. Les formateurs sont excellents."</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Partner Marc T." className="w-14 h-14 rounded-full border-2 border-brand-orange object-cover" />
                  <div>
                    <h4 className="font-bold text-lg">Marc T.</h4>
                    <p className="text-sm text-gray-300">Directeur Marketing</p>
                  </div>
                </div>
                <p className="text-gray-200 italic">"Professionnalisme et réactivité. L'équipe a su comprendre nos besoins spécifiques pour notre campagne d'impression."</p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Prêt à démarrer votre projet ?</h2>
            <p className="text-xl text-gray-600 mb-10">Que ce soit pour une refonte de site, une identité visuelle ou pour apprendre un nouveau métier.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="bg-brand-orange hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-xl transition-all transform hover:scale-105">
                Demander un devis gratuit
              </Link>
              <Link to="/training" className="bg-white hover:bg-gray-100 text-brand-blue border border-gray-200 px-8 py-4 rounded-lg font-bold text-lg shadow-md transition-all">
                Voir nos formations
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};

export default Home;