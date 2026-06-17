import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-dark text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="flex flex-col">
          <Link to="/" className="flex items-baseline gap-1 mb-6">
            <span className="font-heading font-bold text-3xl tracking-tighter text-white leading-none">
              GA
            </span>
            <span className="text-xl font-light tracking-widest text-[#D4AF37] uppercase mt-1">
              Outdoor Services
            </span>
          </Link>
          <p className="text-stone-300 text-sm leading-relaxed mb-6">
            Outdoor Spaces Built To Impress. Professional outdoor construction and landscape improvement services serving Woodstock and surrounding Georgia communities.
          </p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/gaoutdoor_servicesga" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-forest flex items-center justify-center hover:bg-gold transition-colors text-white">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading italic text-2xl mb-6 text-white">Quick Links</h4>
          <ul className="flex flex-col gap-3">
            {[
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
              { name: 'Services', path: '/services' },
              { name: 'Best Of Our Work', path: '/work' },
              { name: 'Contact', path: '/contact' },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-stone-300 hover:text-gold transition-colors text-sm">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading italic text-2xl mb-6 text-white">Our Services</h4>
          <ul className="flex flex-col gap-3">
            {[
              'Irrigation Systems',
              'Outdoor Lighting',
              'Concrete Installation',
              'Paver Installation',
              'Retaining Walls'
            ].map((service) => (
              <li key={service}>
                <Link to="/services" className="text-stone-300 hover:text-gold transition-colors text-sm">
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading italic text-2xl mb-6 text-white">Contact Us</h4>
          <ul className="flex flex-col gap-4">
            <li>
              <a href="tel:+17147570759" className="flex items-start gap-3 text-stone-300 hover:text-gold transition-colors group">
                <Phone className="w-5 h-5 text-gold mt-0.5 group-hover:text-white" />
                <span className="text-sm">+1 714-757-0759</span>
              </a>
            </li>
            <li>
              <a href="mailto:gaoutdoorservices1@outlook.com" className="flex items-start gap-3 text-stone-300 hover:text-gold transition-colors group">
                <Mail className="w-5 h-5 text-gold mt-0.5 group-hover:text-white" />
                <span className="text-sm break-all">gaoutdoorservices1@outlook.com</span>
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3 text-stone-300">
                <MapPin className="w-5 h-5 text-gold mt-0.5" />
                <span className="text-sm">Woodstock, Georgia 30189<br/>Serving Surrounding Areas</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-stone-500 uppercase tracking-widest">
        <p>© {currentYear} GA Outdoor Services. All Rights Reserved.</p>
        <div className="mt-4 md:mt-0 flex gap-4">
          <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
