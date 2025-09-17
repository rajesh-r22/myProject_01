import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Dumbbell, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/trainers', label: 'Trainers' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg py-3' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-2">
          <Dumbbell className="h-8 w-8 text-red-600" />
          <span className="text-xl font-bold tracking-tight">DINO TARGET</span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink 
              key={link.path} 
              to={link.path}
              className={({ isActive }) => 
                isActive 
                  ? 'text-red-600 font-semibold'
                  : 'text-gray-300 hover:text-white transition-colors duration-300'
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="btn btn-primary">
            Join Now
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu} 
          className="md:hidden text-gray-200 focus:outline-none"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`
        md:hidden fixed inset-0 z-40 bg-gray-900 transition-transform duration-300 ease-in-out transform 
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        pt-24 px-6
      `}>
        <div className="flex flex-col space-y-8 items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-xl ${isActive ? 'text-red-600 font-semibold' : 'text-gray-300'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className="btn btn-primary w-full text-center mt-4">
            Join Now
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;