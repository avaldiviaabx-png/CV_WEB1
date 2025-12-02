import React from 'react';
import { Code2, Figma, Smartphone, Globe, Database, Layers } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Frontend Development', icon: Code2, level: 95, color: 'from-blue-400 to-blue-600' },
    { name: 'UI/UX Design', icon: Figma, level: 90, color: 'from-purple-400 to-purple-600' },
    { name: 'Mobile Development', icon: Smartphone, level: 85, color: 'from-cyan-400 to-cyan-600' },
    { name: 'Web Technologies', icon: Globe, level: 92, color: 'from-green-400 to-green-600' },
    { name: 'Database Design', icon: Database, level: 80, color: 'from-orange-400 to-orange-600' },
    { name: 'System Architecture', icon: Layers, level: 88, color: 'from-pink-400 to-pink-600' }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Sobre <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Mí</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Desarrollador apasionado con más de 5 años de experiencia creando experiencias digitales excepcionales
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="backdrop-blur-md bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">Mi Historia</h3>
            <div className="space-y-4 text-white/80">
              <p>
                Comencé mi viaje en el desarrollo web hace más de 5 años, fascinado por la 
                intersección entre el diseño y la tecnología. Mi enfoque siempre ha sido 
                crear soluciones que no solo funcionen perfectamente, sino que también 
                deleiten a los usuarios.
              </p>
              <p>
                Me especializo en React, TypeScript, y tecnologías modernas de frontend, 
                siempre manteniéndome al día con las últimas tendencias y mejores prácticas 
                de la industria.
              </p>
              <p>
                Cuando no estoy programando, me encontrarás explorando nuevas tendencias de 
                diseño, contribuyendo a proyectos open source, o mentorizando a nuevos 
                desarrolladores.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'GraphQL'].map((tech) => (
                <span key={tech} className="px-3 py-1 backdrop-blur-md bg-white/10 border border-white/20 rounded-full text-sm text-white/90">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="backdrop-blur-md bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-8">Habilidades Técnicas</h3>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name} className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 backdrop-blur-md bg-gradient-to-r ${skill.color}/20 rounded-lg border border-white/10`}>
                        <skill.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white font-medium">{skill.name}</span>
                    </div>
                    <span className="text-white/80 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full backdrop-blur-md bg-white/10 rounded-full h-2 border border-white/20">
                    <div 
                      className={`bg-gradient-to-r ${skill.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;