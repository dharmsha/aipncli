// components/Footer.jsx
'use client';

import React, { useState } from 'react';
import { 
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin, 
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaHeart 
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // Yahan API call ya subscription logic add karein
      console.log('Subscribed with email:', email);
      setSubscribed(true);
      setEmail('');
      
      // Reset message after 3 seconds
      setTimeout(() => {
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-white pt-12 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Company Info */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              YourBrand
            </h2>
            <p className="text-gray-300 leading-relaxed">
              We create cutting-edge web solutions using Next.js 14 and modern technologies.
            </p>
            <div className="flex space-x-4 pt-2">
              {[
                { icon: <FaFacebook />, color: 'hover:text-blue-500' },
                { icon: <FaTwitter />, color: 'hover:text-blue-400' },
                { icon: <FaInstagram />, color: 'hover:text-pink-500' },
                { icon: <FaLinkedin />, color: 'hover:text-blue-700' }
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className={`text-gray-400 text-xl p-2 rounded-full bg-gray-800 ${social.color} transition-all duration-300 hover:scale-110`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-green-300 border-l-4 border-green-500 pl-3">
              Navigation
            </h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Portfolio', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`/${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-white flex items-center group transition"
                  >
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-green-300 border-l-4 border-green-500 pl-3">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-green-400 mt-1 mr-4 flex-shrink-0" />
                <span className="text-gray-300">123 Tech Park, Innovation Road, Mumbai 400001</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-green-400 mr-4 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-white transition">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-green-400 mr-4 flex-shrink-0" />
                <a href="mailto:info@yourbrand.com" className="text-gray-300 hover:text-white transition">
                  info@yourbrand.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter with Client-side Interactivity */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-green-300 border-l-4 border-green-500 pl-3">
              Stay Updated
            </h3>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for the latest updates
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-95"
              >
                {subscribed ? 'Subscribed! ✓' : 'Subscribe Now'}
              </button>
              
              {subscribed && (
                <p className="text-green-400 text-sm animate-pulse">
                  Thank you for subscribing! 🎉
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center text-gray-400">
              <span>Made with</span>
              <FaHeart className="mx-2 text-red-500 animate-pulse" />
              <span>using Next.js & Tailwind</span>
            </div>
            
            <p className="text-gray-400 text-sm">
              © {currentYear} YourBrand. All rights reserved.
            </p>
            
            <div className="flex space-x-6">
              {['Privacy Policy', 'Terms', 'Cookies'].map((item) => (
                <a
                  key={item}
                  href={`/${item.toLowerCase().replace(' ', '-')}`}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          
          {/* Tech Stack Badges */}
          <div className="flex justify-center items-center space-x-4 mt-6 pt-6 border-t border-gray-800">
            <span className="text-xs text-gray-500">Built with:</span>
            <div className="flex space-x-2">
              {['Next.js 14', 'React', 'Tailwind', 'TypeScript'].map((tech) => (
                <span 
                  key={tech}
                  className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;