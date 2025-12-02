import React from 'react';
import { Github, Linkedin, Twitter, Instagram, Mail, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "#", name: "GitHub" },
    { icon: Linkedin, href: "#", name: "LinkedIn" },
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Mail, href: "mailto:alex@uxuidev.com", name: "Email" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              UX/UI Dev
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Creando experiencias digitales excepcionales que combinan diseño intuitivo 
              con desarrollo técnico de vanguardia. Transformando ideas en realidades digitales.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-3 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300 transform hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {[
                { name: 'Inicio', href: '#hero' },
                { name: 'Sobre Mí', href: '#about' },
                { name: 'Portafolio', href: '#portfolio' },
                { name: 'Servicios', href: '#services' },
                { name: 'Contacto', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-white/70 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Contacto</h3>
            <div className="space-y-3 text-sm">
              <p className="text-white/70">
                <span className="text-white font-medium">Email:</span><br />
                alex@uxuidev.com
              </p>
              <p className="text-white/70">
                <span className="text-white font-medium">Teléfono:</span><br />
                +1 (555) 123-4567
              </p>
              <p className="text-white/70">
                <span className="text-white font-medium">Ubicación:</span><br />
                Ciudad de México, MX
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-white/60 text-sm">
            <span>© 2024 Alex UX/UI Developer. Hecho con</span>
            <Heart size={16} className="text-red-500 fill-current animate-pulse" />
            <span>y mucho código</span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-3 backdrop-blur-md bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-xl text-white hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 transform hover:scale-110"
            aria-label="Volver arriba"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;