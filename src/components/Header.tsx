import React, { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-amber-600" style={{ fontFamily: 'Playfair Display' }}>
              Desert Dreams
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-gray-700 hover:text-amber-600 transition-colors duration-300"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('packages')}
              className="text-gray-700 hover:text-amber-600 transition-colors duration-300"
            >
              Tours
            </button>
            <button
              onClick={() => scrollToSection('story')}
              className="text-gray-700 hover:text-amber-600 transition-colors duration-300"
            >
              Our Story
            </button>
            <button
              onClick={() => scrollToSection('exclusive')}
              className="text-gray-700 hover:text-amber-600 transition-colors duration-300"
            >
              Exclusive
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-gray-700 hover:text-amber-600 transition-colors duration-300"
            >
              Reviews
            </button>
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-gray-600">
              <Phone size={16} />
              <span className="text-sm">+971 50 123 4567</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Mail size={16} />
              <span className="text-sm">info@desertdreams.ae</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('hero')}
                className="text-left py-2 text-gray-700 hover:text-amber-600 transition-colors duration-300"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('packages')}
                className="text-left py-2 text-gray-700 hover:text-amber-600 transition-colors duration-300"
              >
                Tours
              </button>
              <button
                onClick={() => scrollToSection('story')}
                className="text-left py-2 text-gray-700 hover:text-amber-600 transition-colors duration-300"
              >
                Our Story
              </button>
              <button
                onClick={() => scrollToSection('exclusive')}
                className="text-left py-2 text-gray-700 hover:text-amber-600 transition-colors duration-300"
              >
                Exclusive
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="text-left py-2 text-gray-700 hover:text-amber-600 transition-colors duration-300"
              >
                Reviews
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;