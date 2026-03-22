import { MapPin, Phone, Mail, Instagram, Facebook, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
               <img src="/img/DentalSmilesLogo.png" alt="Dental Smiles Logo" className="h-10 w-auto" />
            </div>
            <p className="text-text/70 font-light leading-relaxed mb-6">
              Modern, compassionate dentistry for the whole family in the heart of Austin, TX.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg text-text mb-6">Quick Links</h4>
            <ul className="space-y-4 text-text/70 font-light">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Our Services</a></li>
              <li><a href="#first-visit" className="hover:text-primary transition-colors">New Patients</a></li>
              <li><a href="#insurance" className="hover:text-primary transition-colors">Financial Options</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Patient Stories</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg text-text mb-6">Contact Us</h4>
            <ul className="space-y-4 text-text/70 font-light">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <span>123 Wellness Way, Suite 200<br/>Austin, TX 78704</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <span>(512) 555-0199</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary flex-shrink-0" />
                <span>hello@dentalsmilesaustin.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading font-bold text-lg text-text mb-6">Hours</h4>
            <ul className="space-y-4 text-text/70 font-light">
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-2"><Clock size={16} className="text-primary" />Mon - Wed</span>
                <span className="font-medium">8:00 AM - 5:00 PM</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-2"><Clock size={16} className="text-primary" />Thursday</span>
                <span className="font-medium">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-2"><Clock size={16} className="text-primary" />Friday</span>
                <span className="font-medium">8:00 AM - 2:00 PM</span>
              </li>
              <li className="flex items-center justify-between text-cta">
                <span className="flex items-center gap-2"><Clock size={16} />Saturday</span>
                <span className="font-bold">By Appointment Only</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text/50 font-light">
          <p>© {new Date().getFullYear()} Dental Smiles Austin. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
