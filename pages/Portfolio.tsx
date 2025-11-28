import React, { useState } from 'react';
import RevealOnScroll from '../components/RevealOnScroll';

const Portfolio: React.FC = () => {
  const categories = ["Tous", "Web", "Design", "Print"];
  const [activeCategory, setActiveCategory] = useState("Tous");

  const projects = [
    { id: 1, title: "E-commerce Mode Bénin", category: "Web", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "Logo Restaurant Saveurs", category: "Design", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "Application Gestion Stock", category: "Web", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Bâche Publicitaire Event", category: "Print", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 5, title: "Identité Visuelle Tech", category: "Design", image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 6, title: "Site Vitrine Cabinet", category: "Web", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  ];

  const filteredProjects = activeCategory === "Tous" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <section className="bg-brand-blue text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Notre Portfolio</h1>
        <p className="text-xl text-gray-200">Découvrez nos dernières réalisations.</p>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-brand-orange text-white shadow-lg transform scale-105' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <RevealOnScroll key={project.id}>
              <div className="group relative overflow-hidden rounded-xl shadow-lg bg-white h-72">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-blue/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-6 text-center">
                  <span className="text-brand-orange text-sm font-bold uppercase tracking-wider mb-2">{project.category}</span>
                  <h3 className="text-white text-2xl font-bold mb-4">{project.title}</h3>
                  <button className="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-brand-blue transition-colors text-sm font-semibold">
                    Voir les détails
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;