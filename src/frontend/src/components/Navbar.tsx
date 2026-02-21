import { useState, useEffect } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/skills', label: 'Skills' },
  { path: '/projects', label: 'Projects' },
  { path: '/experience', label: 'Experience' },
  { path: '/vision', label: 'Vision' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/chat', label: 'AI Chat' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav shadow-neon' : 'bg-transparent'
        }`}
        style={{
          animation: 'slideDown 0.5s ease-out',
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              to="/"
              className="text-2xl font-bold text-neon-cyan transition-opacity duration-300 hover:opacity-80"
              style={{ animation: 'fadeIn 0.5s ease-out 0.2s both' }}
            >
              SNN
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    currentPath === link.path
                      ? 'text-neon-cyan glow-text'
                      : 'text-gray-300 hover:text-neon-cyan'
                  }`}
                  style={{ animation: `fadeInUp 0.5s ease-out ${0.1 * index}s both` }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-neon-cyan p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{
            animation: 'fadeIn 0.3s ease-out',
          }}
        >
          <div className="absolute inset-0 bg-dark-bg/95 backdrop-blur-xl">
            <div className="flex flex-col items-center justify-center h-full space-y-6">
              {navLinks.map((link, index) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMobileMenu}
                  className={`text-2xl font-medium transition-all duration-300 ${
                    currentPath === link.path
                      ? 'text-neon-cyan glow-text scale-110'
                      : 'text-gray-300 hover:text-neon-cyan'
                  }`}
                  style={{ animation: `slideInRight 0.3s ease-out ${0.1 * index}s both` }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
