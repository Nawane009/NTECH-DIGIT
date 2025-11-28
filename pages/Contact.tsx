import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Merci ! Votre message a été envoyé. Nous vous recontacterons très bientôt.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-20">
      <section className="bg-brand-blue text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contactez-nous</h1>
        <p className="text-xl text-gray-200">Discutons de votre prochain projet.</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <RevealOnScroll>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Restons en contact</h2>
            <p className="text-gray-600 mb-10 text-lg">
              Une question sur nos formations ? Besoin d'un devis pour un site web ou une impression ? 
              Remplissez le formulaire ou passez nous voir.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-brand-orange/10 p-4 rounded-lg">
                  <MapPin className="text-brand-orange" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Notre Adresse</h3>
                  <p className="text-gray-600">Quartier Haie Vive, Rue 340<br />Cotonou, Bénin</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-orange/10 p-4 rounded-lg">
                  <Phone className="text-brand-orange" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Téléphone</h3>
                  <p className="text-gray-600">+229 97 00 00 00<br />+229 95 00 00 00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-orange/10 p-4 rounded-lg">
                  <Mail className="text-brand-orange" size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">Email</h3>
                  <p className="text-gray-600">contact@ntechdigit.com<br />support@ntechdigit.com</p>
                </div>
              </div>
            </div>

            {/* Simulated Map */}
            <div className="mt-10 h-64 w-full bg-gray-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center relative">
              <img src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Map Location" className="w-full h-full object-cover opacity-60" />
              <span className="absolute font-bold bg-white px-4 py-2 rounded-lg shadow-lg text-brand-blue flex items-center gap-2">
                <MapPin size={18} className="text-brand-orange" /> NTECH DIGIT
              </span>
            </div>
          </RevealOnScroll>

          {/* Form Side */}
          <RevealOnScroll delay={200}>
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Envoyez un message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="Devis">Demande de devis</option>
                    <option value="Formation">Renseignement Formation</option>
                    <option value="Partenariat">Partenariat</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Comment pouvons-nous vous aider ?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-orange text-white font-bold py-4 rounded-lg hover:bg-orange-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <Send size={20} />
                  Envoyer le message
                </button>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
};

export default Contact;