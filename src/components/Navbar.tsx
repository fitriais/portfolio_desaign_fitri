import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => scrollToSection('home')}
              className="transition-opacity hover:opacity-80"
            >
              <span style={{ color: '#6366F1', fontWeight: 600 }}>Fitri Aisyah</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="transition-opacity hover:opacity-70"
              style={{ color: '#1F2937' }}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="transition-opacity hover:opacity-70"
              style={{ color: '#1F2937' }}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="transition-opacity hover:opacity-70"
              style={{ color: '#1F2937' }}
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="transition-opacity hover:opacity-70"
              style={{ color: '#1F2937' }}
            >
              Contact
            </button>
          </div>

          {/* Mobile Hamburger Icon */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg transition-colors hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" style={{ color: '#6366F1' }} />
              ) : (
                <Menu className="h-6 w-6" style={{ color: '#6366F1' }} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-6 py-4 space-y-3">
            <button 
              onClick={() => scrollToSection('home')}
              className="block w-full text-left px-4 py-2 rounded-lg transition-colors hover:bg-gray-100"
              style={{ color: '#1F2937' }}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-4 py-2 rounded-lg transition-colors hover:bg-gray-100"
              style={{ color: '#1F2937' }}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="block w-full text-left px-4 py-2 rounded-lg transition-colors hover:bg-gray-100"
              style={{ color: '#1F2937' }}
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 rounded-lg transition-colors hover:bg-gray-100"
              style={{ color: '#1F2937' }}
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
