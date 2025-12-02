import React, { useEffect, useState } from 'react';
import { ChevronDown, Code, Palette, Zap } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const toRotate = [
    "UX/UI Developer",
    "Frontend Specialist", 
    "Design Enthusiast",
    "Problem Solver"
  ];

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, typingSpeed);

    return () => { clearInterval(ticker) };
  }, [displayText, isDeleting, loopNum, typingSpeed]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting 
      ? fullText.substring(0, displayText.length - 1)
      : fullText.substring(0, displayText.length + 1);

    setDisplayText(updatedText);

    if (isDeleting) {
      setTypingSpeed(prev => prev / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(80);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(150);
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="backdrop-blur-md bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
          <div className="flex justify-center space-x-4 mb-8">
            <div className="p-3 backdrop-blur-md bg-blue-500/20 rounded-full border border-blue-400/30">
              <Code className="w-6 h-6 text-blue-400" />
            </div>
            <div className="p-3 backdrop-blur-md bg-purple-500/20 rounded-full border border-purple-400/30">
              <Palette className="w-6 h-6 text-purple-400" />
            </div>
            <div className="p-3 backdrop-blur-md bg-cyan-500/20 rounded-full border border-cyan-400/30">
              <Zap className="w-6 h-6 text-cyan-400" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Hola, soy{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Alex
            </span>
          </h1>

          <div className="h-20 md:h-24 flex items-center justify-center">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-light text-white/90">
              <span className="border-r-2 border-blue-400 animate-pulse">
                {displayText}
              </span>
            </h2>
          </div>

          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Creo experiencias digitales excepcionales que combinan diseño intuitivo 
            con desarrollo técnico de vanguardia. Especializado en transformar ideas 
            complejas en soluciones simples y elegantes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 backdrop-blur-md bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full text-white font-semibold hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 transform hover:scale-105">
              Ver Portafolio
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">→</span>
            </button>
            <button className="px-8 py-4 backdrop-blur-md bg-white/10 border border-white/20 rounded-full text-white font-semibold hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              Descargar CV
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/4 left-1/3 w-16 h-16 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full animate-pulse"></div>
      </div>
    </section>
  );
};

export default Hero;