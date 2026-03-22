import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="fill-red-500 text-red-500" size={28} />
              <span className="text-xl font-bold">Blood Donor</span>
            </div>
            <p className="text-gray-400">
              Connecting donors with those in need. Save lives by donating blood.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-white transition">Home</Link>
              <Link to="/about" className="block text-gray-400 hover:text-white transition">About Us</Link>
              <Link to="/register" className="block text-gray-400 hover:text-white transition">Register as Donor</Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail size={18} />
                <span>info@blooddonor.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={18} />
                <span>+1 234 567 8900</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} />
                <span>123 Health Street, Medical City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Blood Donor. All rights reserved. Save lives, donate blood.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
