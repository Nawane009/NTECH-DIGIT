import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              NTECH<span className="text-brand-orange">DIGIT</span>
            </h2>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Nous propulsons votre présence digitale vers de nouveaux sommets. 
              Expertise, créativité et innovation au service de votre croissance en Afrique et ailleurs.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b-2 border-brand-orange inline-block pb-1">Liens Rapides</h3>
            <ul className="space-y-3">
              {[
                { name: 'Accueil', path: '/' },
                { name: 'À Propos', path: '/about' },
                { name: 'Nos Services', path: '/services' },
                { name: 'Formations', path: '/training' },
                { name: 'Portfolio', path: '/portfolio' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-300 hover:text-brand-orange transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b-2 border-brand-orange inline-block pb-1">Nos Services</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="hover:text-white transition-colors cursor-pointer">Développement Web & Mobile</li>
              <li className="hover:text-white transition-colors cursor-pointer">Design Graphique & Branding</li>
              <li className="hover:text-white transition-colors cursor-pointer">Marketing Digital</li>
              <li className="hover:text-white transition-colors cursor-pointer">Impression Numérique</li>
              <li className="hover:text-white transition-colors cursor-pointer">Formation Pratique</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b-2 border-brand-orange inline-block pb-1">Nous Contacter</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-orange flex-shrink-0" size={20} />
                <span>Cotonou, Bénin<br/>Quartier Haie Vive, Rue 340</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-orange flex-shrink-0" size={20} />
                <span>+229 97 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-orange flex-shrink-0" size={20} />
                <span>contact@ntechdigit.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} NTECH DIGIT. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white">Mentions Légales</a>
            <a href="#" className="hover:text-white">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;