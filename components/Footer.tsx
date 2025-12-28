import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer: React.FC = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blog" },
    { name: "Profile", path: "/profile" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-slate-950 text-white border-t-4 border-accent">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-white flex items-center">
              <span className="text-accent mr-2">●</span> AkhlaqueViews
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Capturing life's most precious moments and crafting digital
              experiences. Your vision, our expertise.
            </p>
            <div className="flex space-x-3 pt-4">
              {/* Social Icons with specific hover colors */}
              <a
                href="#"
                className="bg-gray-800 p-2.5 rounded-lg hover:bg-[#1877F2] hover:-translate-y-1 transition-all duration-300 group"
              >
                <Facebook className="h-5 w-5 text-gray-300 group-hover:text-white" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2.5 rounded-lg hover:bg-[#E4405F] hover:-translate-y-1 transition-all duration-300 group"
              >
                <Instagram className="h-5 w-5 text-gray-300 group-hover:text-white" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2.5 rounded-lg hover:bg-[#1DA1F2] hover:-translate-y-1 transition-all duration-300 group"
              >
                <Twitter className="h-5 w-5 text-gray-300 group-hover:text-white" />
                <span className="sr-only">Twitter</span>
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2.5 rounded-lg hover:bg-[#0A66C2] hover:-translate-y-1 transition-all duration-300 group"
              >
                <Linkedin className="h-5 w-5 text-gray-300 group-hover:text-white" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-[-8px] left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-accent hover:pl-1 transition-all duration-200 block text-sm flex items-center"
                  >
                    <span className="mr-1 text-accent opacity-0 hover:opacity-100 transition-opacity">
                      ›
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase mb-6 relative inline-block">
              Contact Info
              <span className="absolute bottom-[-8px] left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <div className="bg-gray-800 p-2 rounded-md group-hover:bg-gray-700 transition-colors mr-3">
                  <MapPin className="h-5 w-5 text-accent" />
                </div>
                <span className="text-gray-400 text-sm mt-1">
                  New Delhi
                  <br />
                  India
                </span>
              </li>
              <li className="flex items-center group">
                <div className="bg-gray-800 p-2 rounded-md group-hover:bg-gray-700 transition-colors mr-3">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <span className="text-gray-400 text-sm">+91-8447113467</span>
              </li>
              <li className="flex items-center group">
                <div className="bg-gray-800 p-2 rounded-md group-hover:bg-gray-700 transition-colors mr-3">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <a
                  href="mailto:contact@akhlaqueviews.com"
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  saakhlaque@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} AkhlaqueViews. All rights
            reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <span className="text-gray-700">|</span>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
