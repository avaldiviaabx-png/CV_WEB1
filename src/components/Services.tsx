import React from 'react';
import { Smartphone, Globe, Palette, Code, Zap, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Desarrollo Web",
      description: "Aplicaciones web modernas y responsivas con las últimas tecnologías",
      features: ["React & Next.js", "TypeScript", "API Integration", "Performance Optimization"],
      price: "Desde $2,000"
    },
    {
      icon: Smartphone,
      title: "Desarrollo Mobile",
      description: "Apps nativas e híbridas para iOS y Android con experiencia premium",
      features: ["React Native", "Flutter", "Native iOS/Android", "App Store Deployment"],
      price: "Desde $3,000"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Diseños intuitivos y atractivos que convierten visitantes en clientes",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      price: "Desde $1,500"
    },
    {
      icon: Code,
      title: "Frontend Development",
      description: "Interfaces interactivas con animaciones y micro-interacciones",
      features: ["Modern Frameworks", "Responsive Design", "Cross-browser Support", "SEO Optimization"],
      price: "Desde $1,800"
    },
    {
      icon: Zap,
      title: "Performance Audit",
      description: "Optimización de velocidad y rendimiento de aplicaciones existentes",
      features: ["Speed Optimization", "Code Review", "Best Practices", "Performance Monitoring"],
      price: "Desde $800"
    },
    {
      icon: Users,
      title: "Consultoría Técnica",
      description: "Asesoramiento estratégico para proyectos digitales complejos",
      features: ["Tech Stack Selection", "Architecture Planning", "Team Mentoring", "Code Reviews"],
      price: "Desde $1,200"
    }
  ];

  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Mis <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Servicios</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Ofrezco soluciones integrales de desarrollo y diseño para llevar tu proyecto al siguiente nivel
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group backdrop-blur-md bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 hover:bg-white/10"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6">
                <div className="inline-flex p-4 backdrop-blur-md bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl border border-white/20 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-white/80 mb-6 leading-relaxed">{service.description}</p>

              <ul className="space-y-3 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-white/70 text-sm">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  {service.price}
                </span>
                <button className="px-6 py-3 backdrop-blur-md bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full text-white font-medium hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 transform hover:scale-105">
                  Contactar
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="backdrop-blur-md bg-white/5 rounded-3xl p-8 border border-white/10 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">¿Necesitas algo personalizado?</h3>
            <p className="text-white/80 mb-6">
              Cada proyecto es único. Contactame para discutir tus necesidades específicas 
              y crear una solución a medida que supere tus expectativas.
            </p>
            <button className="px-8 py-4 backdrop-blur-md bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full text-white font-semibold hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 transform hover:scale-105">
              Solicitar Cotización Personalizada
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;