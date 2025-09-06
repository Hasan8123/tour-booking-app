import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-amber-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display' }}>
              Desert Dreams
            </h3>
            <p className="text-amber-200 mb-4">
              Creating unforgettable desert safari experiences in Dubai since 2010. 
              Your adventure awaits in the heart of the Arabian desert.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-amber-200 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-amber-200 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-amber-200 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#hero" className="text-amber-200 hover:text-white transition-colors">Home</a></li>
              <li><a href="#packages" className="text-amber-200 hover:text-white transition-colors">Tour Packages</a></li>
              <li><a href="#story" className="text-amber-200 hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#exclusive" className="text-amber-200 hover:text-white transition-colors">Exclusive Packages</a></li>
              <li><a href="#reviews" className="text-amber-200 hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-amber-200">
              <li>Evening Desert Safari</li>
              <li>Morning Desert Safari</li>
              <li>Overnight Camping</li>
              <li>Private Tours</li>
              <li>Quad Biking</li>
              <li>Camel Riding</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone size={16} className="mr-3 text-amber-400" />
                <span className="text-amber-200">+971 50 123 4567</span>
              </div>
              <div className="flex items-center">
                <Mail size={16} className="mr-3 text-amber-400" />
                <span className="text-amber-200">info@desertdreams.ae</span>
              </div>
              <div className="flex items-start">
                <MapPin size={16} className="mr-3 text-amber-400 mt-1" />
                <span className="text-amber-200">
                  Al Qudra Desert, Dubai, UAE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-amber-800 mt-12 pt-8 text-center">
          <p className="text-amber-200">
            © 2024 Desert Dreams. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;