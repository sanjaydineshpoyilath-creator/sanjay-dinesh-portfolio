import { Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026; // Set specifically to the year 2026 per guidelines

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <footer className="py-12 border-t border-borderColor/50 bg-card/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Copyright & Location */}
        <div className="text-center md:text-left space-y-1">
          <p className="font-space text-sm font-bold text-primary">
            © {currentYear} Sanjay Dinesh
          </p>
          <p className="font-sans text-xs text-secondary">
            Thrissur, Kerala, India
          </p>
        </div>

        {/* Center: Scroll to top shorthand */}
        <button
          onClick={() => handleScroll('home')}
          className="font-space text-xs font-semibold text-secondary hover:text-accent transition-colors focus:outline-none"
        >
          Back to Top ↑
        </button>

        {/* Right Side: Social Media Icons */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/sanjaydineshpoyilath-creator"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-borderColor bg-card text-secondary focus:outline-none"
            title="GitHub"
            id="footer-github"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/sanjay-dinesh-8984572a8/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-borderColor bg-card text-secondary focus:outline-none"
            title="LinkedIn"
            id="footer-linkedin"
          >
            <Linkedin size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
