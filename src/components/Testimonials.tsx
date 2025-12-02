import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "María González",
      position: "CEO, TechStartup",
      company: "TechStartup Inc.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
      text: "Alex transformó completamente nuestra presencia digital. Su atención al detalle y capacidad para entender nuestras necesidades fue excepcional. El resultado superó todas nuestras expectativas."
    },
    {
      id: 2,
      name: "Carlos Ruiz",
      position: "CTO, InnovateLab",
      company: "InnovateLab Solutions",
      rating: 5,
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
      text: "Trabajar con Alex fue una experiencia increíble. Su expertise técnico y visión creativa resultaron en una aplicación que nuestros usuarios adoran. Definitivamente volveremos a trabajar juntos."
    },
    {
      id: 3,
      name: "Ana Martínez",
      position: "Marketing Director",
      company: "Digital Agency Pro",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg",
      text: "Alex no solo entregó un producto excepcional, sino que también nos educó sobre las mejores prácticas. Su comunicación constante y profesionalismo hicieron que todo el proceso fuera muy fluido."
    },
    {
      id: 4,
      name: "Luis Fernández",
      position: "Product Manager",
      company: "E-commerce Plus",
      rating: 5,
      avatar: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
      text: "La plataforma de e-commerce que desarrolló Alex revolucionó nuestro negocio. Las ventas aumentaron un 150% en los primeros tres meses. Su enfoque en UX/UI realmente marca la diferencia."
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentData = testimonials[currentTestimonial];

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Lo que dicen mis{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Clientes</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            La satisfacción de mis clientes es mi mayor orgullo. Aquí algunas de sus experiencias trabajando conmigo.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="backdrop-blur-md bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex p-3 backdrop-blur-md bg-blue-500/20 rounded-full border border-blue-400/30 mb-4">
                <Quote className="w-8 h-8 text-blue-400" />
              </div>
            </div>

            <div className="text-center mb-8">
              <p className="text-lg md:text-xl text-white/90 leading-relaxed italic mb-8">
                "{currentData.text}"
              </p>

              <div className="flex justify-center mb-4">
                {[...Array(currentData.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src={currentData.avatar}
                  alt={currentData.name}
                  className="w-16 h-16 rounded-full border-2 border-white/20"
                />
                <div className="text-left">
                  <h4 className="font-bold text-white">{currentData.name}</h4>
                  <p className="text-white/80 text-sm">{currentData.position}</p>
                  <p className="text-blue-400 text-sm">{currentData.company}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={prevTestimonial}
                className="p-3 backdrop-blur-md bg-white/10 border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial
                        ? 'bg-gradient-to-r from-blue-400 to-purple-500'
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3 backdrop-blur-md bg-white/10 border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            { number: "50+", label: "Proyectos Completados" },
            { number: "25+", label: "Clientes Satisfechos" },
            { number: "5★", label: "Calificación Promedio" }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center backdrop-blur-md bg-white/5 rounded-3xl p-8 border border-white/10">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;