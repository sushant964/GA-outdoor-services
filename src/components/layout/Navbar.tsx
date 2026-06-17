import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Best Of Our Work', path: '/work' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Top Banner */}
      <div className="hidden lg:flex bg-charcoal text-white/90 text-[10px] uppercase tracking-widest py-2 px-6 items-center justify-between z-50 relative">
        <div className="flex items-center gap-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gold" />
            <span>Woodstock, Georgia 30189</span>
          </div>
          <div className="flex-1" />
          <a href="mailto:gaoutdoorservices1@outlook.com" className="flex items-center gap-2 hover:text-gold transition-colors">
            <Mail className="w-4 h-4 text-gold" />
            <span>gaoutdoorservices1@outlook.com</span>
          </a>
          <a href="tel:+17147570759" className="flex items-center gap-2 hover:text-gold transition-colors">
            <Phone className="w-4 h-4 text-gold" />
            <span>+1 714-757-0759</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={cn(
          'fixed w-full z-40 transition-all duration-300',
          isScrolled || isOpen ? 'bg-white shadow-md py-4' : 'bg-white/95 backdrop-blur-sm lg:bg-white/80 py-5'
        )}
        style={{ top: isScrolled ? '0' : 'auto' }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-baseline gap-1">
            <span className="font-heading font-bold text-3xl tracking-tighter text-forest leading-none">
              GA
            </span>
            <span className="text-xl font-light tracking-widest text-charcoal uppercase mt-1">
              Outdoor Services
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-xs font-semibold uppercase tracking-widest transition-colors pb-1',
                  location.pathname === link.path ? 'text-forest border-b-2 border-gold' : 'text-charcoal hover:text-forest'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 px-5 py-2 bg-charcoal text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-forest transition-all shadow-lg shadow-black/10 rounded-none"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-forest-dark"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {links.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      'text-lg font-medium py-2 border-b border-gray-50',
                      location.pathname === link.path ? 'text-forest' : 'text-charcoal'
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  className="bg-charcoal text-center hover:bg-forest text-white px-6 py-3 mt-2 rounded-none text-xs font-bold uppercase tracking-widest transition-colors shadow-lg"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {/* Spacer to push content down when not scrolled if we want to avoid content under transparent nav - actually since it's absolute/fixed we might need pt here or in layout */}
    </>
  );
}
