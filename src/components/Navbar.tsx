import { useState } from 'react';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ activeSection, darkMode, toggleDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Education', id: 'education' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Adjust for sticky navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-borderColor transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleScroll('home')}
          className="font-space text-xl font-bold tracking-tight text-primary focus:outline-none"
          id="nav-logo"
        >
          Sanjay Dinesh
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`font-sans text-sm font-medium tracking-wide relative py-2 focus:outline-none ${
                activeSection === item.id
                  ? 'text-accent'
                  : 'text-secondary'
              }`}
              id={`nav-link-${item.id}`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent rounded-full animate-fade-in" />
              )}
            </button>
          ))}
        </div>

        {/* Right Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-xl border border-borderColor text-secondary focus:outline-none"
            aria-label="Toggle theme"
            id="theme-toggle-desktop"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Download Resume */}
          <a
            href="/SANJAY'S _CV.pdf"
            download="Sanjay-Dinesh-Resume.pdf"
            className="flex items-center gap-2 px-5 py-2.5 bg-accent text-white font-sans text-sm font-semibold rounded-xl shadow-md focus:outline-none"
            id="download-resume-desktop"
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>

        {/* Mobile Menu Actions */}
        <div className="flex items-center space-x-3 lg:hidden">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg border border-borderColor text-secondary focus:outline-none"
            aria-label="Toggle theme"
            id="theme-toggle-mobile"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg border border-borderColor text-secondary focus:outline-none"
            aria-label="Toggle menu"
            id="mobile-menu-btn"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-20 bg-background/95 backdrop-blur-md z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col p-6 space-y-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`font-space text-lg font-semibold text-left py-2 border-b border-borderColor/50 focus:outline-none ${
                activeSection === item.id ? 'text-accent' : 'text-secondary'
              }`}
              id={`nav-mobile-${item.id}`}
            >
              {item.label}
            </button>
          ))}

          <a
            href="/SANJAY'S _CV.pdf"
            download="Sanjay-Dinesh-Resume.pdf"
            className="flex items-center justify-center gap-2 w-full py-3.5 bg-accent text-white font-sans font-semibold rounded-xl shadow-md focus:outline-none"
            id="download-resume-mobile"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
