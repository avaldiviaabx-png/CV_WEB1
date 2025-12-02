import React, { useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "web",
      image: "https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg",
      description: "Plataforma de e-commerce moderna con React, Next.js y Stripe",
      technologies: ["React", "Next.js", "Stripe", "Tailwind CSS"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "Mobile Banking App",
      category: "mobile",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      description: "Aplicación móvil de banca digital con diseño intuitivo",
      technologies: ["React Native", "TypeScript", "Firebase"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "Dashboard Analytics",
      category: "web",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
      description: "Dashboard de análisis con visualizaciones interactivas",
      technologies: ["React", "D3.js", "Node.js", "MongoDB"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      id: 4,
      title: "Brand Identity",
      category: "design",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg",
      description: "Identidad visual completa para startup tecnológica",
      technologies: ["Figma", "Adobe Creative Suite", "Branding"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      id: 5,
      title: "Task Management App",
      category: "mobile",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
      description: "App de gestión de tareas con sincronización en la nube",
      technologies: ["Flutter", "Firebase", "Cloud Functions"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      id: 6,
      title: "Portfolio Website",
      category: "web",
      image: "https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg",
      description: "Portfolio personal con animaciones avanzadas",
      technologies: ["React", "Framer Motion", "GSAP"],
      demoUrl: "#",
      githubUrl: "#"
    }
  ];

  const filters = [
    { id: 'all', name: 'Todos' },
    { id: 'web', name: 'Web' },
    { id: 'mobile', name: 'Mobile' },
    { id: 'design', name: 'Design' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Mi <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Portafolio</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Una selección de mis proyectos más destacados que demuestran mi experiencia en desarrollo y diseño
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12">
          <div className="backdrop-blur-md bg-white/5 rounded-2xl p-2 border border-white/10">
            <div className="flex space-x-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeFilter === filter.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Filter size={16} />
                    <span>{filter.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group backdrop-blur-md bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                    <a
                      href={project.demoUrl}
                      className="p-3 backdrop-blur-md bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors duration-200"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      className="p-3 backdrop-blur-md bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors duration-200"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-white/80 mb-4 text-sm leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 backdrop-blur-md bg-white/10 border border-white/20 rounded-full text-xs text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;