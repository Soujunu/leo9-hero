import React, { useState } from "react";
import { FaBolt, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer">
            <FaBolt className="text-purple-500 w-6 h-6 transition-transform duration-300 hover:rotate-12" />
            <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 transition-transform duration-300 hover:scale-110">
              MyBrand
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6">
            <a href="#home" className="text-gray-700 hover:text-purple-500 transition-colors">Home</a>
            <a href="#about" className="text-gray-700 hover:text-purple-500 transition-colors">About</a>
            <a href="#services" className="text-gray-700 hover:text-purple-500 transition-colors">Services</a>
            <a href="#contact" className="text-gray-700 hover:text-purple-500 transition-colors">Contact</a>
            <button className="bg-purple-500 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-purple-600 transition-colors">
              Get Started
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
              {isOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pt-2 pb-4 space-y-2 shadow-md">
          <a href="#home" className="block text-gray-700 hover:text-purple-500 transition-colors">Home</a>
          <a href="#about" className="block text-gray-700 hover:text-purple-500 transition-colors">About</a>
          <a href="#services" className="block text-gray-700 hover:text-purple-500 transition-colors">Services</a>
          <a href="#contact" className="block text-gray-700 hover:text-purple-500 transition-colors">Contact</a>
          <button className="w-full bg-purple-500 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-purple-600 transition-colors mt-2">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
