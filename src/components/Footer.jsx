import React from "react";
import { Bot, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";
import logoImage from "../assets/images/logo.jpeg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/share/1BSFdMH93p/", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "https://www.instagram.com/techtrons.sce?igsh=MTM1ZWVmM3lheTYzNw==", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" }
  ];

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Features", href: "#features" },
    { name: "Projects", href: "#projects" },
    { name: "Team", href: "#team" },
    { name: "Events", href: "#events" },
    { name: "Join Us", href: "#join" }
  ];

  const contactInfo = [
    { icon: Mail, text: "techtrons.sce@gmail.com" },
    { icon: Phone, text: "+91 9040942617" },
    { icon: MapPin, text: "Srinix College, Balasore, Odisha" }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-black border-t border-gray-800 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-3 group">
               <div className="w-10 h-10 rounded-lg overflow-hidden group-hover:scale-110 transition-transform duration-300">
              <img src={logoImage} alt="Techtrons Robotics Club Logo" className="w-full h-full object-cover" />
            </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Techtrons Robotics Club
                </h3>
                <p className="text-xs text-gray-400">Srinix College Balasore</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Engineering the future through innovation, collaboration, and cutting-edge robotics technology.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="p-2 rounded-lg bg-gray-800 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-500 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 group"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-sm hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            <ul className="space-y-3">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <li key={index} className="flex items-center space-x-3 text-gray-300">
                    <Icon className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span className="text-sm">{contact.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Newsletter/CTA */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Stay Updated</h4>
            <p className="text-gray-300 text-sm">
              Join our community and stay updated with the latest robotics innovations and events.
            </p>
            <button 
              className="w-full px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
              onClick={() => scrollToSection('#join')}
            >
              Join Us Now
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Techtrons Robotics Club. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <button className="hover:text-cyan-400 transition-colors duration-300">
                Privacy Policy
              </button>
              <button className="hover:text-cyan-400 transition-colors duration-300">
                Terms of Service
              </button>
              <button className="hover:text-cyan-400 transition-colors duration-300">
                Code of Conduct
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-cyan-400/50 to-transparent opacity-20"></div>
      </div>
    </footer>
  );
};

export default Footer;