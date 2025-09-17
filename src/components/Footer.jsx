import { NavLink } from 'react-router-dom';
import { Dumbbell, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo and about section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-8 w-8 text-red-600" />
              <span className="text-xl font-bold text-white tracking-tight">DINO TARGET</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Push your limits and achieve your fitness goals with our state-of-the-art equipment and expert trainers.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="text-gray-400 hover:text-red-600 transition-colors">Home</NavLink>
              </li>
              <li>
                <NavLink to="/about" className="text-gray-400 hover:text-red-600 transition-colors">About Us</NavLink>
              </li>
              <li>
                <NavLink to="/trainers" className="text-gray-400 hover:text-red-600 transition-colors">Our Trainers</NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-gray-400 hover:text-red-600 transition-colors">Contact</NavLink>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer">Personal Training</li>
              <li className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer">Group Classes</li>
              <li className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer">Nutrition Planning</li>
              <li className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer">Fitness Assessment</li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-red-600 mt-1 flex-shrink-0" />
                <span className="text-gray-400">42/1 Fitness Colony, Hyderabad, 500032</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-red-600 flex-shrink-0" />
                <span className="text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-red-600 flex-shrink-0" />
                <span className="text-gray-400">info@dinotarget.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} Dino Target Fitness Gym. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-500 hover:text-red-600 text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-red-600 text-sm">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;